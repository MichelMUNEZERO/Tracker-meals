import { useState } from 'react'

function SidebarCollapseToggle() {
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <button
      aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      aria-pressed={isCollapsed}
      className="sidebar-collapse-toggle"
      onClick={() => setIsCollapsed((collapsed) => !collapsed)}
      title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      type="button"
    />
  )
}

export default SidebarCollapseToggle
