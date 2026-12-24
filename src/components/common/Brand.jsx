import logoUrl from '../../assets/brand/gatherly-mark.png'

const defaultClassName = 'inline-flex items-center gap-2.5 text-[21px] font-bold tracking-[-1px] text-ink no-underline'

function Brand({
  className = defaultClassName,
  imageClassName = 'size-[38px] shrink-0 object-contain',
  nameClassName = '',
}) {
  return (
    <a aria-label="Gatherly Event home" className={className} href="/">
      <img alt="" className={imageClassName} src={logoUrl} />
      <span className={nameClassName}>Gatherly Event</span>
    </a>
  )
}

export default Brand
