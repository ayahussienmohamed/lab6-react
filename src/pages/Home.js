import { useSelector } from "react-redux";

function HomePage() {
  const { content } = useSelector((state) => state.mylang);

  return (
    <div className="container text-center my-5">
      <div className="card shadow p-5">
        <h1 className="fw-bold text-primary">{content.home}</h1>
        <p className="lead mt-3">{content.welcome_message}</p>
      </div>
    </div>
  );
}
export default HomePage;
