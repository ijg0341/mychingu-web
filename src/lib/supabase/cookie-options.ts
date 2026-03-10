/**
 * 공통 쿠키 도메인 설정
 * 프로덕션에서는 .mychingu.app으로 설정하여
 * 모든 서브도메인(realestate.mychingu.app, tax.mychingu.app 등)에서
 * 인증 쿠키를 공유합니다.
 */
const COOKIE_DOMAIN = ".mychingu.app";

export function withDomain(options: Record<string, unknown> = {}) {
  if (process.env.NODE_ENV === "production") {
    return { ...options, domain: COOKIE_DOMAIN };
  }
  return options;
}
