import { useContext, useMemo, useCallback } from "react";
import { UserContext } from "../../context/UserContext";
import ListTable from "../../components/ListTable";
import UserAlert from "./UserAlert";
import { getBadgeClass } from "../../utils/badgeUtils";

const Users = () => {
  const { state, fetchList, deleteUser } = useContext(UserContext);

  const columns = useMemo(() => [
    {
      key: "name",
      label: "Name",
      accessor: (row) => row.name,
      className: "fw-semibold text-capitalize",
    },
    {
      key: "email",
      label: "Email",
      accessor: (row) => row.email,
    },
    {
      key: "phone",
      label: "Phone",
      accessor: (row) => row.phone,
    },
    {
      key: "role",
      label: "Role",
      accessor: (row) => row.role,
      type: "badge",
      getBadgeClass: (value) => getBadgeClass(value, "userRole"),
    },
    {
      key: "status",
      label: "Status",
      accessor: (row) => row.status,
      type: "badge",
      getBadgeClass: (value) => getBadgeClass(value, "userStatus"),
    },
  ], []);

  const enrichedUsers = useMemo(() => {
    if (!Array.isArray(state.users)) return [];

    return state.users.map((user) => ({
      ...user,
      detailLink: `/user-detail/${user._id}`,
      editLink: `/save-user/${user._id}`,
    }));
  }, [state.users]);

  const handlePageChange = useCallback((page) => {
    fetchList(page);
  }, [fetchList]);

  const handleDelete = useCallback((id) => {
    deleteUser(id);
  }, [deleteUser]);

  return (
    <ListTable
      items={enrichedUsers}
      columns={columns}
      totalPages={state.pagination?.totalPages || 0}
      onPageChange={handlePageChange}
      onDelete={handleDelete}
      addLink="/save-user"
      addLabel="Add User"
      emptyMessage="No users found"
      emptyIcon="fas fa-users"
      alertComponent={UserAlert}
      title="Users"
      subtitle="Manage all system users"
    />
  );
};

export default Users;