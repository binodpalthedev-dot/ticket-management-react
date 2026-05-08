/**
 * Badge utilities - centralize all badge mapping logic
 */

export const badgeMap = {
  // Project statuses
  projectStatus: {
    active: "success",
    pending: "warning",
    completed: "primary",
    "in-progress": "info",
    "on-hold": "secondary",
    cancelled: "danger",
  },

  // Task statuses
  taskStatus: {
    todo: "secondary",
    "in-progress": "info",
    "on-hold": "warning",
    completed: "success",
    cancelled: "danger",
  },

  // User status
  userStatus: {
    active: "success",
    inactive: "danger",
  },

  // User roles
  userRole: {
    admin: "dark",
    manager: "primary",
    developer: "info",
    client: "warning",
  },
};

export const getBadgeClass = (value, mapType) => {
  return badgeMap[mapType]?.[value?.toLowerCase()] || "secondary";
};