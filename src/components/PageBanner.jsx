function PageBanner({ title, subtitle }) {
  return (
    <section className="bg-yellow-600 text-white py-16 text-center">
      <h1 className="text-4xl font-bold mb-3">{title}</h1>
      {subtitle && (
        <p className="text-lg text-yellow-100">
          {subtitle}
        </p>
      )}
    </section>
  );
}

export default PageBanner;