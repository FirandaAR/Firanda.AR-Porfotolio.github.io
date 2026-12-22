import RollingText from './RollingText'

const channels = [
  {
    label: 'Abdurrozzaq Zero',
    href: 'https://www.youtube.com/@Abdurrozzaq-zero',
  },
  {
    label: 'ثلاثة الشاكرين',
    href: 'https://www.youtube.com/@ثلاثةالشاكرين',
  },
]

export default function YoutubeLinks({ darkMode }) {
  const menuClass = darkMode
    ? 'bg-[#B9C5B1] text-[#240606]'
    : 'bg-[#C5D3BE] text-[#590D0D]'

  return (
    <details className="group relative inline-block">
      <summary className="roll-button roll-button--filled inline-flex cursor-pointer list-none items-center gap-2 [&::-webkit-details-marker]:hidden">
        <RollingText>YouTube</RollingText>
        <span aria-hidden="true">↗</span>
      </summary>
      <div
        className={`absolute left-0 top-full z-50 mt-2 min-w-48 border border-current p-2 shadow-lg ${menuClass}`}
      >
        {channels.map((channel) => (
          <a
            key={channel.href}
            href={channel.href}
            target="_blank"
            rel="noreferrer"
            className="block whitespace-nowrap px-3 py-2 text-sm normal-case transition-colors hover:bg-black/10 focus-visible:outline focus-visible:outline-1"
          >
            {channel.label}
            <span className="ml-2" aria-hidden="true">
              ↗
            </span>
          </a>
        ))}
      </div>
    </details>
  )
}
