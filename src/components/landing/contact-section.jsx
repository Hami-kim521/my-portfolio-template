import { useState } from 'react';
import Alert from '@mui/material/Alert';

import useGuestbook from '../../hooks/use-guestbook';
import ContactInfo from './contact-info';
import GuestbookFan from './guestbook-fan';
import GuestbookForm from './guestbook-form';
import GuestbookList from './guestbook-list';
import LineReveal from '../ui/line-reveal';

/**
 * ContactSection 컴포넌트 - Contact 섹션 (방명록 부채꼴 카드 + 연락처 + 작성 폼)
 * 레퍼런스의 "What's up on socials" 섹션처럼 카드를 부채꼴로 펼쳐 보여 준다.
 *
 * Example usage:
 * <ContactSection />
 */
export default function ContactSection() {
  const { entries, isLoading, hasMore, errorMessage, loadMore, addEntry } = useGuestbook();
  const [isListOpen, setIsListOpen] = useState(false);

  return (
    <section id="contact" className="hm-contact" data-theme="light" aria-labelledby="contact-title">
      <header className="hm-contact__head">
        <p className="hm-eyebrow">
          <LineReveal>Guestbook</LineReveal>
        </p>
        <h2 id="contact-title" className="hm-title">
          <span className="hm-title__bold">What&rsquo;s up</span>
          <span className="hm-title__serif">on the guestbook</span>
        </h2>
        <p className="hm-contact__lead">좋은 이야기를 나눌 준비가 되어 있어요. 편하게 말을 걸어주세요.</p>
      </header>

      {errorMessage && <Alert severity="error" sx={{ maxWidth: 560, mx: 'auto', mb: 2 }}>{errorMessage}</Alert>}
      {!isLoading && <GuestbookFan entries={entries} />}

      <div className="hm-contact__panel">
        <ContactInfo />
        <h3 className="hm-contact__form-title">메모 남기기</h3>
        <GuestbookForm onSubmit={addEntry} />
      </div>

      <div className="hm-contact__all">
        <button type="button" className="hm-pill-button" onClick={() => setIsListOpen((prev) => !prev)} aria-expanded={isListOpen}>
          {isListOpen ? '메모 목록 접기' : '모든 메모 펼쳐 보기'}
        </button>
        {isListOpen && (
          <div className="hm-contact__list-wrap">
            <GuestbookList entries={entries} isLoading={isLoading} hasMore={hasMore} onLoadMore={loadMore} />
          </div>
        )}
      </div>
    </section>
  );
}
