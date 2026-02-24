export function Footer() {
  return (
    <footer className="bg-[#f8f8f8] border-t border-border-color px-6 py-4">
      <div className="flex items-center gap-5 flex-wrap mb-3">
        {/* Footer Links */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] text-text-secondary cursor-pointer transition-colors duration-200 hover:text-text-primary">
            써클차트소개
          </span>
          <span className="text-[11px] text-border-color">|</span>
          <span className="text-[11px] text-text-secondary cursor-pointer transition-colors duration-200 hover:text-text-primary">
            차트제휴신청
          </span>
          <span className="text-[11px] text-border-color">|</span>
          <span className="text-[11px] text-text-secondary cursor-pointer transition-colors duration-200 hover:text-text-primary">
            이메일주소무단수집거부
          </span>
          <span className="text-[11px] text-border-color">|</span>
          <span className="text-[11px] text-text-secondary cursor-pointer transition-colors duration-200 hover:text-text-primary">
            개인정보취급방침
          </span>
        </div>

        {/* Social Icons */}
        <div className="flex gap-2 ml-auto">
          <a href="#" className="text-text-secondary transition-colors duration-200 hover:text-text-primary no-underline">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
          <a href="#" className="text-text-secondary transition-colors duration-200 hover:text-text-primary no-underline">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
            </svg>
          </a>
        </div>

        {/* Family Site Selector */}
        <select className="px-2 py-1 border border-border-color rounded text-[11px] text-text-secondary bg-white cursor-pointer font-[inherit]">
          <option>패밀리 사이트</option>
          <option>한국콘텐츠진흥원</option>
          <option>한국저작권보호원</option>
          <option>문화체육관광부</option>
          <option>한국저작권위원회</option>
        </select>
      </div>

      {/* Copyright */}
      <div className="text-[10px] text-text-muted leading-relaxed">
        <p className="m-0">사단법인 한국음악콘텐츠협회 | 대표자 : 황정호 | 사업자등록번호 : 214-82-07279</p>
        <p className="m-0">서울특별시 마포구 동교로 162 (서교동, 케이팝스퀘어) 4층 | TEL : 02-745-1901 | FAX : 02-745-1903</p>
        <p className="m-0">Copyright © CIRCLE CHART. All rights reserved.</p>
      </div>
    </footer>
  )
}
