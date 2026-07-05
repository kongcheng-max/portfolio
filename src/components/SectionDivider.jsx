/**
 * SectionDivider — A subtle glow bridge between adjacent page sections.
 * The glow line activates when scrolled into view.
 */
export default function SectionDivider() {
  return (
    <div className="section-divider" role="separator" aria-hidden="true">
      <div className="section-divider__glow reveal" />
    </div>
  )
}
