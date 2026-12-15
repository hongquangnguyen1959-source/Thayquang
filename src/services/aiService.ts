import { getApiUrl } from "../utils/apiConfig";

const MAX_RETRIES = 6;
const INITIAL_BACKOFF = 2500;

function isNetworkFailureMessage(message: string): boolean {
	const lower = String(message || "").toLowerCase();
	return (
		lower.includes("failed to fetch") ||
		lower.includes("network error") ||
		lower.includes("networkerror") ||
		lower.includes("load failed") ||
		lower.includes("connection closed") ||
		lower.includes("terminated") ||
		lower.includes("aborted") ||
		lower.includes("timeout") ||
		lower.includes("quá hạn")
	);
}

async function callWithRetry<T>(fn: () => Promise<T>, retries = 0, maxRetries = MAX_RETRIES): Promise<T> {
	try {
		return await fn();
	} catch (err: unknown) {
		const error = err as any;
		const message = String(error?.message || "").toLowerCase();
		const status = String(error?.status || "");
		
		const isQuotaError = 
			message.includes("429") || 
			message.includes("resource_exhausted") ||
			message.includes("limit exceeded") ||
			message.includes("resource has been exhausted") ||
			message.includes("quota") ||
			message.includes("exhausted") ||
			status.includes("429");
			
		const isHighDemandError = 
			message.includes("high demand") ||
			message.includes("overloaded") ||
			message.includes("unavailable") ||
			message.includes("try again later") ||
			message.includes("503") ||
			status.includes("503");
			
		const isNetworkError = isNetworkFailureMessage(message);

		const isAuthErr = 
			status === "401" ||
			message.includes("api_key_missing") ||
			message.includes("unauthenticated") ||
			message.includes("access_token_type_unsupported") ||
			message.includes("invalid authentication credentials") ||
			message.includes("expected oauth 2 access token");

		if (isAuthErr) {
			throw err;
		}

		if (isQuotaError || isHighDemandError || isNetworkError) {
			if (retries < maxRetries) {
				const isThrottle = isQuotaError || isHighDemandError;
				const delay = isThrottle 
					? Math.min(INITIAL_BACKOFF * Math.pow(2, retries) + (Math.random() * 1000), 30000)
					: 1500;
				console.warn(`[AI Service] ${isQuotaError ? 'Quota exceeded' : isHighDemandError ? 'High demand / Overloaded (503)' : 'Network error'}. Retrying in ${Math.round(delay)}ms (attempt ${retries + 1}/${maxRetries})...`);
				await new Promise(resolve => setTimeout(resolve, delay));
				return callWithRetry(fn, retries + 1, maxRetries);
			}
			const finalError: any = new Error(
				isQuotaError 
					? "AI_QUOTA_EXHAUSTED" 
					: isHighDemandError 
						? "Hệ thống AI đang quá tải do lượt yêu cầu cao. Vui lòng thử lại sau giây lát." 
						: "Hệ thống AI đang quá tải hoặc lỗi kết nối. Vui lòng thử lại sau."
			);
			finalError.status = isQuotaError ? 429 : 503;
			throw finalError;
		}
		
		throw err;
	}
}

let cachedAI: any = null;
let cachedKey = "";

export const getAI = (): any => {
	let apiKey = "";
	
	try {
		apiKey = (typeof localStorage !== "undefined" ? localStorage.getItem("user_gemini_key") : "") || "";
	} catch (_) {}

	apiKey = (apiKey || "").trim().replace(/[^\x20-\x7E]/g, '');

	if (cachedAI && cachedKey === apiKey) {
		return cachedAI;
	}

	const hasCustomKey = apiKey && apiKey.trim().length > 0;
	const activeMaxRetries = hasCustomKey ? 6 : 5;

	const fetchGenerateFallback = async (params: any): Promise<string> => {
		const response = await fetch(getApiUrl('/api/ai/generate'), {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				apiKey,
				model: params.model,
				contents: params.contents,
				config: params.config
			})
		});

		if (!response.ok) {
			let errInfo: any = {};
			try {
				errInfo = await response.json();
			} catch (_) {}
			
			let errMsg = errInfo.error || `HTTP error! status: ${response.status}`;
			if (
				response.status === 401 ||
				(typeof errMsg === 'string' && (
					errMsg.includes('API key not valid') ||
					errMsg.includes('API Key not found') ||
					errMsg.includes('API_KEY_INVALID') ||
					errMsg.includes('API_KEY_MISSING') ||
					errMsg.includes('invalid authentication credentials') ||
					errMsg.includes('Expected OAuth 2 access token') ||
					errMsg.includes('UNAUTHENTICATED') ||
					errMsg.includes('login cookie')
				))
			) {
				errMsg = "API_KEY_MISSING";
			}
			
			const error: any = new Error(errMsg);
			error.status = response.status;
			throw error;
		}

		const data = await response.json();
		return data?.text || "";
	};

	const ai = {
		models: {
			generateContent: async (params: any) => {
				return callWithRetry(async () => {
					const text = await fetchGenerateFallback(params);
					return { text };
				}, 0, activeMaxRetries);
			},
			generateContentStream: async (params: any) => {
				async function* streamGenerator() {
					let hasYieldedAnyText = false;
					const maxStreamAttempts = 3;

					for (let attempt = 0; attempt < maxStreamAttempts; attempt++) {
						const controller = new AbortController();
						const connectTimeout = setTimeout(() => controller.abort(), 120000);
						let reader: ReadableStreamDefaultReader<Uint8Array> | null = null;

						try {
							const response = await fetch(getApiUrl('/api/ai/stream'), {
								method: 'POST',
								headers: { 'Content-Type': 'application/json' },
								signal: controller.signal,
								body: JSON.stringify({
									apiKey,
									model: params.model,
									contents: params.contents,
									config: params.config
								})
							});
							clearTimeout(connectTimeout);

							if (!response.ok) {
								let errInfo: any = {};
								try {
									errInfo = await response.json();
								} catch (_) {}
								
								let errMsg = errInfo.error || `HTTP error! status: ${response.status}`;
								if (
									response.status === 401 ||
									(typeof errMsg === 'string' && (
										errMsg.includes('API key not valid') ||
										errMsg.includes('API Key not found') ||
										errMsg.includes('API_KEY_INVALID') ||
										errMsg.includes('API_KEY_MISSING') ||
										errMsg.includes('invalid authentication credentials') ||
										errMsg.includes('Expected OAuth 2 access token') ||
										errMsg.includes('UNAUTHENTICATED') ||
										errMsg.includes('login cookie')
									))
								) {
									errMsg = "API_KEY_MISSING";
								}
								
								const error: any = new Error(errMsg);
								error.status = response.status;
								throw error;
							}

							if (!response.body) {
								throw new Error("No response body");
							}

							reader = response.body.getReader();
							const decoder = new TextDecoder("utf-8");
							let buffer = "";

							while (true) {
								const readPromise = reader.read();
								const timeoutPromise = new Promise<ReadableStreamReadResult<Uint8Array>>((_, reject) => {
									const timer = setTimeout(() => {
										reject(new Error("Kết nối tới AI bị quá hạn (timeout). Vui lòng thử lại."));
									}, 90000);
									readPromise.finally(() => clearTimeout(timer));
								});

								const { done, value } = await Promise.race([readPromise, timeoutPromise]);
								if (done) {
									buffer += decoder.decode();
								} else {
									buffer += decoder.decode(value, { stream: true });
								}
								
								const lines = buffer.split('\n');
								buffer = done ? "" : (lines.pop() || "");
								
								for (const line of lines) {
									if (line.startsWith('data: ')) {
										const data = line.slice(6).trim();
										if (data === '[DONE]') {
											return;
										}
										if (data) {
											let parsed: any = null;
											try {
												parsed = JSON.parse(data);
											} catch (_) {
												// ignore chunk parse error
											}
											if (parsed) {
												if (parsed.error) {
													let streamErrMsg = parsed.error;
													const lowerStreamErr = String(streamErrMsg).toLowerCase();
													if (
														lowerStreamErr.includes('api key not valid') ||
														lowerStreamErr.includes('api key not found') ||
														lowerStreamErr.includes('api_key_invalid') ||
														lowerStreamErr.includes('api_key_missing') ||
														lowerStreamErr.includes('invalid authentication credentials') ||
														lowerStreamErr.includes('expected oauth 2') ||
														lowerStreamErr.includes('access_token_type_unsupported') ||
														lowerStreamErr.includes('unauthenticated') ||
														lowerStreamErr.includes('unauthorized') ||
														parsed.status === 401
													) {
														streamErrMsg = "API_KEY_MISSING";
													}
													const err: any = new Error(streamErrMsg);
													err.status = (parsed.status === 401 || streamErrMsg === "API_KEY_MISSING") ? 401 : (parsed.status || 500);
													throw err;
												}
												if (parsed.text) {
													hasYieldedAnyText = true;
												}
												yield parsed;
											}
										}
									}
								}
								if (done) break;
							}

							if (hasYieldedAnyText) {
								return;
							}
							throw new Error("Empty stream response");
						} catch (streamErr: any) {
							clearTimeout(connectTimeout);
							if (reader) {
								try {
									await reader.cancel();
								} catch (_) {}
							}

							// If partial text was already yielded before a mid-stream drop, finish cleanly so caller continuation logic can resume
							if (hasYieldedAnyText) {
								return;
							}

							const msg = String(streamErr?.message || "");
							const status = String(streamErr?.status || "");
							if (status === "401" || msg === "API_KEY_MISSING") {
								throw streamErr;
							}

							// Retry stream on network/empty error, or fall back to non-streaming /api/ai/generate on final attempt
							if (attempt + 1 < maxStreamAttempts) {
								await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
								continue;
							}

							const fallbackText = await callWithRetry(() => fetchGenerateFallback(params), 0, 2);
							if (fallbackText) {
								yield { text: fallbackText };
								return;
							}

							throw streamErr;
						} finally {
							clearTimeout(connectTimeout);
							if (reader) {
								try {
									reader.releaseLock();
								} catch (_) {}
							}
						}
					}
				}

				return streamGenerator();
			}
		}
	};

	cachedAI = ai;
	cachedKey = apiKey;
	return ai;
};
