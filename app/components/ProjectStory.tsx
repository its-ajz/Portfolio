// fullDesc uses **word** for emphasis (written like markdown) but nothing
// upstream ever parsed it, so paragraphs rendered the literal asterisks.
// Splits on the marker pairs and renders the captured text as <strong>.
function renderInlineBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    return part
  })
}

// fullDesc separates paragraphs with \n\n but "- item" lines within a
// paragraph are single-\n-separated — HTML collapses bare \n to a space,
// so a bullet block rendered as one <p> read as "- item1 - item2 - item3"
// on one line instead of an actual list. Groups each paragraph's lines
// into consecutive text-run / bullet-list segments so bullets render as a
// real <ul>, including paragraphs that open with a label line before the
// list (e.g. "What we built:\n- thing one\n- thing two").
function splitIntoBlocks(para: string): Array<{ type: 'text' | 'list'; lines: string[] }> {
  const blocks: Array<{ type: 'text' | 'list'; lines: string[] }> = []
  for (const line of para.split('\n')) {
    const isBullet = line.trim().startsWith('- ')
    const last = blocks[blocks.length - 1]
    if (last && last.type === (isBullet ? 'list' : 'text')) {
      last.lines.push(line)
    } else {
      blocks.push({ type: isBullet ? 'list' : 'text', lines: [line] })
    }
  }
  return blocks
}

export default function ProjectStory({ text }: { text: string }) {
  return text.split('\n\n').map((para, i) => (
    <div key={i}>
      {splitIntoBlocks(para).map((block, j) =>
        block.type === 'list' ? (
          <ul key={j}>
            {block.lines.map((line, k) => (
              <li key={k}>{renderInlineBold(line.trim().replace(/^- /, ''))}</li>
            ))}
          </ul>
        ) : (
          <p key={j}>{renderInlineBold(block.lines.join(' '))}</p>
        )
      )}
    </div>
  ))
}
