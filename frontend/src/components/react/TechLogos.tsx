function TechLogos({ logos }: any) {
  if (!logos) return;
  return (
    <div className="flex gap-10 w-fit">
      {logos.map((logo: any) => (
        <img key={logo.name} src={logo.iconUrl} alt={logo.name} />
      ))}
    </div>
  );
}

export default TechLogos;
