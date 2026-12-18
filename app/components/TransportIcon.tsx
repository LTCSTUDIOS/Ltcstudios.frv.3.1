export default function TransportIcon({playing}: {playing: boolean}) {
  return <svg width="1em" height="1em" viewBox="0 0 12 12" aria-hidden="true" style={{verticalAlign:"-.1em"}}>
    <path fill="currentColor" d={playing?"M1 1h3v10H1zM8 1h3v10H8z":"M1 0l11 6-11 6z"}/>
  </svg>;
}
