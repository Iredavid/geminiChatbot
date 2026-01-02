import "./title.css";

export function Title({ controlToggle, toggle }) {
  return (
    <div className="titleCont">
      <div
        onClick={() => {
          const newToggle = !toggle;
          controlToggle(newToggle);
        }}
      >
        <i className="fi-tr-sidebar"></i>
      </div>
      Gemini Chat
    </div>
  );
}
