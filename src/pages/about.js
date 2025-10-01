import { useSelector } from "react-redux";

function AboutPage() {
  const { content } = useSelector((state) => state.mylang);

  return (
    <div className="container my-5">
      <div className="card shadow p-5">
        <h1 className="fw-bold text-success">{content.about}</h1>
        <p className="mt-3 fs-5">{content.about_message}</p>
      </div>
    </div>
  );
}
export default AboutPage;
