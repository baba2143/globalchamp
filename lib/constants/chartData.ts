/**
 * Chart Data - Temporary static data from original script.js
 * Will be replaced with database queries in Phase 2
 */

export interface ChartEntry {
  rank: number
  change: string
  changeType: 'up' | 'down' | 'same' | 'new'
  title: string
  artist: string
  album: string
  production: string
  distribution: string
}

/**
 * Original 50-song data from script.js (lines 5-56)
 */
export const CHART_DATA: ChartEntry[] = [
  { rank: 1, change: "+5", changeType: "up", title: "404 (New Era)", artist: "KiiiKiii (키키)", album: "Delulu Pack", production: "스타쉽엔터테인먼트", distribution: "Kakao Entertainment" },
  { rank: 2, change: "1", changeType: "down", title: "그대 작은 나의 세상이 되어", artist: "카더가든", album: "부재", production: "두루두루 아티스트 컴퍼니", distribution: "MO records" },
  { rank: 3, change: "1", changeType: "down", title: "사랑하게 될 거야", artist: "한로로", album: "이상비행", production: "어센틱(authentic)", distribution: "포크라노스" },
  { rank: 4, change: "1", changeType: "down", title: "Good Goodbye", artist: "화사 (HWASA)", album: "Good Goodbye", production: "피네이션", distribution: "Kakao Entertainment" },
  { rank: 5, change: "1", changeType: "down", title: "Drowning", artist: "WOODZ (조승연)", album: "OO-LI", production: "EDAM엔터테인먼트", distribution: "Kakao Entertainment" },
  { rank: 6, change: "1", changeType: "down", title: "0+0", artist: "한로로", album: "자몽살구클럽", production: "어센틱(authentic)", distribution: "더 볼트" },
  { rank: 7, change: "new", changeType: "new", title: "BANG BANG", artist: "IVE (아이브)", album: "REVIVE+", production: "스타쉽엔터테인먼트", distribution: "Kakao Entertainment" },
  { rank: 8, change: "1", changeType: "down", title: "Blue Valentine", artist: "NMIXX", album: "Blue Valentine", production: "JYP Entertainment", distribution: "Dreamus" },
  { rank: 9, change: "1", changeType: "down", title: "Golden", artist: "HUNTR/X, EJAE, AUDREY NUNA, REI AMI, KPop Demon Hunters Cast", album: "KPop Demon Hunters (Soundtrack from the Netflix Film)", production: "K-Pop Demon Hunters", distribution: "Universal Music" },
  { rank: 10, change: "1", changeType: "down", title: "타임캡슐", artist: "다비치", album: "타임캡슐", production: "CAM", distribution: "Kakao Entertainment" },
  { rank: 11, change: "1", changeType: "down", title: "NOT CUTE ANYMORE", artist: "아일릿(ILLIT)", album: "NOT CUTE ANYMORE", production: "빌리프랩", distribution: "지니뮤직, Stone Music Entertainment" },
  { rank: 12, change: "1", changeType: "down", title: "멸종위기사랑", artist: "이찬혁", album: "EROS", production: "YG Entertainment", distribution: "YG PLUS" },
  { rank: 13, change: "1", changeType: "down", title: "Love Love Love", artist: "에픽하이 (EPIK HIGH)", album: "Remapping The Human Soul", production: "Stone Music Entertainment", distribution: "지니뮤직" },
  { rank: 14, change: "1", changeType: "down", title: "ONE MORE TIME", artist: "ALLDAY PROJECT", album: "ONE MORE TIME", production: "The Black Label", distribution: "YG PLUS" },
  { rank: 15, change: "1", changeType: "down", title: "뛰어(JUMP)", artist: "BLACKPINK", album: "뛰어(JUMP)", production: "YG Entertainment", distribution: "YG PLUS" },
  { rank: 16, change: "-", changeType: "same", title: "toxic till the end", artist: "로제 (ROSE)", album: "rosie", production: "Atlantic Records, THEBLACKLABEL", distribution: "YG PLUS" },
  { rank: 17, change: "2", changeType: "down", title: "SPAGHETTI (feat. j-hope of BTS)", artist: "LE SSERAFIM (르세라핌)", album: "SPAGHETTI", production: "쏘스뮤직", distribution: "YG PLUS" },
  { rank: 18, change: "1", changeType: "down", title: "어제보다 슬픈 오늘", artist: "우디(Woody)", album: "어제보다 슬픈 오늘", production: "골든문(GDM)", distribution: "Kakao Entertainment" },
  { rank: 19, change: "1", changeType: "down", title: "FOCUS", artist: "Hearts2Hearts (하츠투하츠)", album: "FOCUS - The 1st Mini Album", production: "SM Entertainment", distribution: "Kakao Entertainment" },
  { rank: 20, change: "2", changeType: "down", title: "어떻게 이별까지 사랑하겠어, 널 사랑하는 거지", artist: "AKMU (악뮤)", album: "항해", production: "YG Entertainment", distribution: "YG PLUS" },
  { rank: 21, change: "2", changeType: "down", title: "모르시나요(PROD.로코베리)", artist: "조째즈", album: "모르시나요", production: "브라더후드엔터테인먼트", distribution: "Kakao Entertainment" },
  { rank: 22, change: "-", changeType: "same", title: "Whiplash", artist: "aespa", album: "Whiplash - The 5th Mini Album", production: "SM Entertainment", distribution: "Kakao Entertainment" },
  { rank: 23, change: "2", changeType: "down", title: "FAMOUS", artist: "ALLDAY PROJECT", album: "FAMOUS", production: "The Black Label", distribution: "YG PLUS" },
  { rank: 24, change: "-", changeType: "same", title: "너의 모든 순간", artist: "성시경", album: "별에서 온 그대 OST Part 7", production: "SBS 콘텐츠허브", distribution: "Kakao Entertainment" },
  { rank: 25, change: "2", changeType: "down", title: "IRIS OUT", artist: "Kenshi Yonezu", album: "IRIS OUT", production: "Sony Music Labels Inc.", distribution: "Sony Music" },
  { rank: 26, change: "-", changeType: "same", title: "like JENNIE", artist: "제니 (JENNIE)", album: "Ruby", production: "Columbia Records, Sony Music Entertainment, OA ENT", distribution: "Kakao Entertainment" },
  { rank: 27, change: "2", changeType: "down", title: "하얀 그리움", artist: "프로미스나인 (fromis_9)", album: "하얀 그리움", production: "어센드엔터테인먼트", distribution: "Dreamus" },
  { rank: 28, change: "-", changeType: "same", title: "내게 사랑이 뭐냐고 물어본다면", artist: "로이킴", album: "내게 사랑이 뭐냐고 물어본다면", production: "WAKEONE", distribution: "지니뮤직, Stone Music Entertainment" },
  { rank: 29, change: "3", changeType: "down", title: "그대만 있다면 (여름날 우리 X 너드커넥션)", artist: "너드커넥션 (Nerd Connection)", album: "그대만 있다면 OST", production: "TOON STUDIO", distribution: "Kakao Entertainment" },
  { rank: 30, change: "1", changeType: "down", title: "천상연", artist: "이창섭", album: "천상연 OST", production: "TOON STUDIO", distribution: "YG PLUS" },
  { rank: 31, change: "2", changeType: "down", title: "STYLE", artist: "Hearts2Hearts (하츠투하츠)", album: "STYLE", production: "SM Entertainment", distribution: "Kakao Entertainment" },
  { rank: 32, change: "5", changeType: "down", title: "달리 표현할 수 없어요", artist: "로이킴", album: "달리 표현할 수 없어요", production: "DEUL", distribution: "YG PLUS" },
  { rank: 33, change: "2", changeType: "down", title: "CAM", artist: "다비치", album: "타임캡슐", production: "CAM", distribution: "Kakao Entertainment" },
  { rank: 34, change: "3", changeType: "down", title: "OVERDRIVE", artist: "TWS (투어스)", album: "4th Mini Album 'play hard'", production: "플레디스", distribution: "YG PLUS" },
  { rank: 35, change: "6", changeType: "down", title: "사랑의 언어 (Love Language)", artist: "김민석", album: "이 사랑 통역 되나요? (Soundtrack from the Netflix Series)", production: "Netflix Music", distribution: "YG PLUS" },
  { rank: 36, change: "6", changeType: "down", title: "힙합보단 사랑, 사랑보단 돈 (Feat. 베이식)", artist: "노아주다 (noahjooda)", album: "M O T N O A H", production: "OUTLIVE", distribution: "Warner Music" },
  { rank: 37, change: "1", changeType: "down", title: "Magnetic", artist: "아일릿(ILLIT)", album: "SUPER REAL ME", production: "빌리프랩", distribution: "지니뮤직, Stone Music Entertainment" },
  { rank: 38, change: "7", changeType: "down", title: "Magnetic", artist: "아일릿(ILLIT)", album: "SUPER REAL ME", production: "빌리프랩", distribution: "지니뮤직, Stone Music Entertainment" },
  { rank: 39, change: "-", changeType: "same", title: "HOME SWEET HOME (feat. 태양, 대성)", artist: "G-Dragon", album: "HOME SWEET HOME", production: "갤럭시코퍼레이션", distribution: "Kakao Entertainment" },
  { rank: 40, change: "2", changeType: "down", title: "Soda Pop", artist: "KPop Demon Hunters Cast, 대니 정, Saja Boys", album: "KPop Demon Hunters (Soundtrack from the Netflix Film)", production: "K-Pop Demon Hunters", distribution: "Universal Music" },
  { rank: 41, change: "7", changeType: "down", title: "Soda Pop", artist: "KPop Demon Hunters Cast", album: "KPop Demon Hunters (Soundtrack from the Netflix Film)", production: "K-Pop Demon Hunters", distribution: "Universal Music" },
  { rank: 42, change: "2", changeType: "down", title: "한 페이지가 될 수 있게", artist: "DAY6", album: "The Book of Us : Gravity", production: "JYP Entertainment", distribution: "Dreamus" },
  { rank: 43, change: "8", changeType: "down", title: "한 페이지가 될 수 있게", artist: "DAY6", album: "The Book of Us : Gravity", production: "JYP Entertainment", distribution: "Dreamus" },
  { rank: 44, change: "2", changeType: "down", title: "APT.", artist: "로제 (ROSE), Bruno Mars", album: "APT.", production: "Atlantic Records, THEBLACKLABEL", distribution: "YG PLUS" },
  { rank: 45, change: "1", changeType: "down", title: "시작의 아이 ❍", artist: "박다혜, 마크툽 (Maktub)", album: "시작의 아이 ❍ ハジマリのコ Starting With You : ♡", production: "Made in Heaven", distribution: "Warner Music" },
  { rank: 46, change: "3", changeType: "down", title: "시작의 아이 ❍", artist: "박다혜, 마크툽 (Maktub)", album: "시작의 아이 ❍", production: "Made in Heaven", distribution: "Warner Music" },
  { rank: 47, change: "4", changeType: "down", title: "REBEL HEART", artist: "IVE (아이브)", album: "IVE EMPATHY", production: "스타쉽엔터테인먼트", distribution: "Kakao Entertainment" },
  { rank: 48, change: "8", changeType: "down", title: "오늘만 I LOVE YOU", artist: "BOYNEXTDOOR", album: "오늘만 I LOVE YOU", production: "KOZ 엔터테인먼트", distribution: "YG PLUS" },
  { rank: 49, change: "-", changeType: "same", title: "Die With A Smile", artist: "Lady Gaga, Bruno Mars", album: "Die With A Smile", production: "Interscope", distribution: "Universal Music" },
  { rank: 50, change: "2", changeType: "down", title: "모든 날, 모든 순간 (Every day, Every Moment)", artist: "폴킴", album: "'키스 먼저 할까요?' OST Part 3", production: "SM Entertainment", distribution: "Kakao Entertainment" },
]
