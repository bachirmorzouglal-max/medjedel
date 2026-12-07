import { FormEvent, useState } from 'react';

type Status = 'idle' | 'sending' | 'success' | 'error';

const messageTypes = ['اقتراح', 'استفسار', 'إضافة معلومة'] as const;

export default function SuggestionForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [messageType, setMessageType] = useState<string>(messageTypes[0]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    try {
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setMessageType(messageTypes[0]);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="form-success" role="status">
        <div className="success-icon" aria-hidden="true">
          <svg viewBox="0 0 52 52">
            <circle cx="26" cy="26" r="24" />
            <path d="M15 27l7 7 15-16" />
          </svg>
        </div>
        <h3>شكراً لك، وصلت رسالتك بنجاح!</h3>
        <p>نقدّر مساهمتك في تطوير هذه البوابة لخدمة مواطني امجدل. سيتم الاطلاع على رسالتك في أقرب وقت.</p>
        <button type="button" className="btn btn-outline" onClick={() => setStatus('idle')}>
          إرسال رسالة أخرى
        </button>
      </div>
    );
  }

  return (
    <form
      name="suggestions"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      className="suggestion-form"
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="form-name" value="suggestions" />
      <p className="visually-hidden">
        <label>
          لا تملأ هذا الحقل: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="form-grid">
        <label className="field">
          <span>
            الاسم الكامل <em>(اختياري)</em>
          </span>
          <input type="text" name="fullName" placeholder="مثال: محمد بن علي" autoComplete="name" />
        </label>

        <label className="field">
          <span>
            الحي أو القرية في امجدل <b aria-hidden="true">*</b>
          </span>
          <input type="text" name="neighborhood" placeholder="اكتب اسم الحي أو القرية" required />
        </label>
      </div>

      <fieldset className="field">
        <legend>
          نوع الرسالة <b aria-hidden="true">*</b>
        </legend>
        <div className="chips">
          {messageTypes.map((type) => (
            <label key={type} className={`chip ${messageType === type ? 'active' : ''}`}>
              <input
                type="radio"
                name="messageType"
                value={type}
                checked={messageType === type}
                onChange={() => setMessageType(type)}
              />
              {type}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="field">
        <span>
          نص الرسالة <b aria-hidden="true">*</b>
        </span>
        <textarea
          name="message"
          rows={5}
          required
          minLength={10}
          placeholder="اكتب اقتراحك أو استفسارك، أو اذكر الوثيقة الناقصة التي تودّ إضافتها..."
        />
      </label>

      {status === 'error' && (
        <p className="form-error" role="alert">
          تعذّر إرسال الرسالة. يُرجى التحقق من اتصالك بالإنترنت والمحاولة مرة أخرى.
        </p>
      )}

      <button type="submit" className="btn btn-primary btn-block" disabled={status === 'sending'}>
        {status === 'sending' ? 'جارٍ الإرسال...' : 'إرسال الرسالة'}
      </button>
    </form>
  );
}
