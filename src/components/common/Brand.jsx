const logoUrl = 'https://kamutaltd.vercel.app/Photo/KAMUTA%20LTD%20%20LOGO.png'

const defaultClassName = 'inline-flex items-center gap-2.5 text-[21px] font-bold tracking-[-1px] text-ink no-underline'

function Brand({
  className = defaultClassName,
  imageClassName = 'size-[34px] shrink-0 rounded-[10px] object-contain',
  nameClassName = '',
}) {
  return (
    <a aria-label="Kamuta Ltd home" className={className} href="/">
      <img alt="" className={imageClassName} src={logoUrl} />
      <span className={nameClassName}>Kamuta Ltd</span>
    </a>
  )
}

export default Brand
