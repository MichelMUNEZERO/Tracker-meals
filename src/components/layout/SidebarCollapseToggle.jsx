import { useState } from 'react'

function SidebarCollapseToggle({ storageKey = 'admin-sidebar-collapsed' }) {
  const [isCollapsed, setIsCollapsed] = useState(() => localStorage.getItem(storageKey) === 'true')

  function toggleCollapsed() {
    const nextCollapsed = !isCollapsed
    localStorage.setItem(storageKey, String(nextCollapsed))
    setIsCollapsed(nextCollapsed)
  }

  return (
    <button
      aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      aria-pressed={isCollapsed}
      className="sidebar-collapse-toggle"
      onClick={toggleCollapsed}
      title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      type="button"
    />
  )
}

export default SidebarCollapseToggle
