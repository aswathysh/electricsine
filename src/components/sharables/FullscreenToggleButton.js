import FullscreenIcon from "@mui/icons-material/Fullscreen";
import FullscreenExitIcon from "@mui/icons-material/FullscreenExit";

export function FullscreenToggleButton({
  isFullscreen,
  onClick,
  className = "",
}) {
  const label = isFullscreen ? "Exit fullscreen" : "Enter fullscreen";

  return (
    <button
      type="button"
      className={`question-fullscreen-control ${className}`.trim()}
      onClick={onClick}
      aria-label={label}
      title={label}
    >
      {isFullscreen ? <FullscreenExitIcon /> : <FullscreenIcon />}
    </button>
  );
}
