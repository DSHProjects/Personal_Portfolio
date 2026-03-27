interface GradientButtonProps {
  text: string;
  fromColor?: string; // default gradient start color
  toColor?: string;   // default gradient end color
  link?: string;      // default "#"
}

function GradientButton(props: GradientButtonProps) {
  const {
    text,
    fromColor = "red",
    toColor = "purple",
    link = "#",
  } = props;

  return (
    <div
      className="flex w-min p-px rounded-md"
      style={{ background: `linear-gradient(to right, ${fromColor}, ${toColor})` }}
    >
      <a href={link}>
        <button className="px-12 py-4 rounded-md bg-black whitespace-nowrap text-3xl">
          {text}
        </button>
      </a>
    </div>
  );
}

export default GradientButton;
