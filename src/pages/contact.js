import { useSelector } from "react-redux";

function ContactPage() {
  const { content } = useSelector((state) => state.mylang);

  return (
    <div className="container my-5">
      <div className="card shadow p-5">
        <h1 className="fw-bold text-danger">{content.contact}</h1>
        <p className="mt-3 fs-5">{content.contact_message}</p>

        <form className="mt-4">
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder={content.name_placeholder}
            />
          </div>
          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              placeholder={content.email_placeholder}
            />
          </div>
          <div className="mb-3">
            <textarea
              className="form-control"
              rows="4"
              placeholder={content.message_placeholder}
            ></textarea>
          </div>
          <button className="btn btn-primary">{content.send_button}</button>
        </form>
      </div>
    </div>
  );
}
export default ContactPage;
