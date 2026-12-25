import React from 'react';

export default function SidebarIcon({ icon }) {
  if (!icon) {
    return null;
  }

  if (typeof icon === 'string') {
    return (
      <img
        src={icon}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="kb-sidebar-icon"
      />
    );
  }

  return (
    <>
      {icon.light && (
        <img
          src={icon.light}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="kb-sidebar-icon kb-sidebar-icon--light"
        />
      )}
      {icon.dark && (
        <img
          src={icon.dark}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="kb-sidebar-icon kb-sidebar-icon--dark"
        />
      )}
    </>
  );
}