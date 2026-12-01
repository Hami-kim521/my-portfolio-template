const THUM_PREFIX = 'https://image.thum.io/get/';

/**
 * DB 의 thumbnail_url 에 thum.io 옵션을 붙인다.
 * - width / crop: 1200x900 화면을 캡처해 4:3 이미지로 축소
 * - maxAge: 12시간이 지난 캡처는 새로 생성
 * - noanimate: 로딩 중 애니메이션 GIF 대신 완성된 PNG 만 받기
 *
 * @param {string} thumbnailUrl - https://image.thum.io/get/{detail_url}
 * @param {number} width - 이미지 가로 픽셀
 * @returns {string} 옵션이 적용된 이미지 주소
 */
export default function getThumbnailSrc(thumbnailUrl, width = 600) {
  return thumbnailUrl.replace(
    THUM_PREFIX,
    `${THUM_PREFIX}width/${width}/crop/900/maxAge/12/noanimate/`,
  );
}
