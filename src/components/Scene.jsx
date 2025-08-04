export default function Scene({ scene, onChoose }) {
  return (
    <div className="scene">
      <p>{scene.text}</p>
      {scene.options.map((opt, index) => (
        <button key={index} onClick={() => onChoose(opt)}>
          {opt.text}
        </button>
      ))}
    </div>
  );
}
