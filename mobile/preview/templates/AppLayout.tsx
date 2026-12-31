import React from 'react';
import { Button } from 'primereact/button';
import { Menu } from 'primereact/menu';
import { Sidebar } from 'primereact/sidebar';
import { Tag } from 'primereact/tag';
import { Toolbar } from 'primereact/toolbar';
import { formatXP, type Section, sections } from '../../practice';

const icons = ['home', 'sitemap', 'calendar', 'user', 'cog'];
const logo = (
  <strong className="logo">
    Forge<span>.</span>
  </strong>
);

export function AppLayout({
  section,
  go,
  open,
  setOpen,
  xp,
  children,
}: React.PropsWithChildren<{
  section: Section;
  go: (label: Section) => void;
  open: boolean;
  setOpen: (value: boolean) => void;
  xp?: number;
}>) {
  const menu = (
    <Menu
      aria-label="Seções"
      model={sections.map((label, i) => ({
        label,
        icon: 'pi pi-' + icons[i],
        className: section === label ? 'current' : '',
        command: () => go(label),
      }))}
    />
  );
  return (
    <>
      <aside>
        {logo}
        {menu}
      </aside>
      <Sidebar
        className="drawer"
        header={logo}
        visible={open}
        onHide={() => setOpen(false)}
      >
        {menu}
      </Sidebar>
      <main>
        <header className="section-banner" data-section={section}>
          <Toolbar
            start={
              <>
                <Button
                  className="hamburger"
                  text
                  icon="pi pi-bars"
                  aria-label="Abrir menu"
                  onClick={() => setOpen(true)}
                />
                <h1>{section}</h1>
              </>
            }
            end={
              xp !== undefined && (
                <Tag rounded icon="pi pi-bolt" value={formatXP(xp) + ' XP'} />
              )
            }
          />
        </header>
        {children}
      </main>
    </>
  );
}
