import Alert from '@mui/material/Alert';

import useGuestbook from '../../hooks/use-guestbook';
import ContactInfo from './contact-info';
import GuestbookForm from './guestbook-form';
import GuestbookList from './guestbook-list';
import LineReveal from '../ui/line-reveal';

/**
 * ContactSection 컴포넌트 - Contact 섹션 (연락처 + 방명록 작성 폼 + 포스트잇 메모 보드)
 * 방명록은 기존 컨셉대로 메모지를 붙여 놓은 롤링페이퍼 보드로 보여 준다.
 *
 * Example usage:
 * <ContactSection />
 */
export default function ContactSection() {
  const { entries, isLoading, hasMore, errorMessage, loadMore, addEntry } = useGuestbook();

  return (
    <section id="contact" className="hm-contact" data-theme="light" aria-labelledby="contact-title">
      <header className="hm-contact__head">
        <p className="hm-eyebrow">
          <LineReveal>Guestbook</LineReveal>
        </p>
        <h2 id="contact-title" className="hm-title">
          <span className="hm-title__bold">Leave a note</span>
          <span className="hm-title__serif">on the wall</span>
        </h2>
        <p className="hm-contact__lead">좋은 이야기를 나눌 준비가 되어 있어요. 편하게 메모를 붙여주세요.</p>
      </header>

      <div className="hm-contact__panel">
        <ContactInfo />
        <h3 className="hm-contact__form-title">메모 남기기</h3>
        <GuestbookForm onSubmit={addEntry} />
      </div>

      {errorMessage && <Alert severity="error" sx={{ maxWidth: 760, mx: 'auto', mt: 4 }}>{errorMessage}</Alert>}

      <div className="hm-contact__board">
        <GuestbookList entries={entries} isLoading={isLoading} hasMore={hasMore} onLoadMore={loadMore} />
      </div>
    </section>
  );
}
