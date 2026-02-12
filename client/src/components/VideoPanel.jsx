
import ReactPlayer from "react-player";

export default function VideoPanel() {
  return (
    <div style={{ height: 300 }}>
      <ReactPlayer
        url="https://www.youtube.com/watch?v=rfscVS0vtbw"
        width="100%"
        height="100%"
        controls
      />
    </div>
  );
}
