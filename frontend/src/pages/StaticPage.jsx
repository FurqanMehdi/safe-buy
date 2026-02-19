function StaticPage({ title, content }) {
  return (
    <section className="container page">
      <h1>{title}</h1>
      <p>{content}</p>
    </section>
  );
}

export default StaticPage;
