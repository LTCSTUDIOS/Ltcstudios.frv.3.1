export default function TransportIcon({playing}: {playing: boolean}) {
  return <svg width="1em" height="1em" viewBox="0 0 12 12" aria-hidden="true" style={{verticalAlign:"-.1em"}}>
    <path fill="currentColor" d={playing?"M1 1h3v10H1zM8 1h3v10H8z":"M1 0l11 6-11 6z"}/>
  </svg>;
}

export function SkipIcon({previous=false}:{previous?:boolean}) {
  return <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
    <path fill="currentColor" transform={previous?"translate(20 0) scale(-1 1)":undefined}
      d="M3 4a1 1 0 0 1 1.5-.86l9 6a1 1 0 0 1 0 1.72l-9 6A1 1 0 0 1 3 16zM15 3h2.5v14H15z"/>
  </svg>;
}
