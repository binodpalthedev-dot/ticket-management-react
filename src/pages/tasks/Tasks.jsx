import { useContext } from "react";
import { TaskContext } from "../../context/TaskContext";
import ListTable from "../../components/ListTable";
import TaskAlert from "./TaskAlert";
import { getBadgeClass } from "../../utils/badgeUtils";

const Tasks = ({user}) => {
  const { state, fetchList, deleteTask, updateTaskStatus } = useContext(TaskContext);
  
  const columns = [
    {
      key: "title",
      label: "Title",
      accessor: (row) => row.title,
      className: "fw-semibold text-capitalize",
    },
    {
      key: "project",
      label: "Project",
      accessor: (row) => row.project?.title,
      className: "text-capitalize",
    },
    {
      key: "assignedBy",
      label: "Assigned By",
      accessor: (row) => row.assignedBy?.name,
      className: "text-capitalize",
    },
    {
      key: "assignedTo",
      label: "Assigned To",
      accessor: (row) => row.assignedTo?.name,
      className: "text-capitalize",
    },
    {
      key: "dueDate",
      label: "Due Date",
      accessor: (row) => row.dueDate,
      type: "date",
    },
    ...(user.role !== "developer"
    ? [
        {
          key: "status",
          label: "Status",
          accessor: (row) => row.status,
          type: "badge",
          getBadgeClass: (value) =>
            getBadgeClass(value, "taskStatus"),
        },
      ]
    : [
        {
          key: "status",
          label: "Status",
          render: (row) => (
            <select
              className="form-select form-select-sm text-capitalize"
              value={row.status || ""}
              onChange={(e) => {
                const value = e.target.value;
                updateTaskStatus(row._id, value)
              }}
            >
              <option value="">Select Status</option>
              <option value="in-progress">In Progress</option>
              <option value="on-hold">Hold</option>
              <option value="completed">Completed</option>
            </select>
          ),
        },
      ]),
  ];

  const enrichedTasks = state.tasks?.map((task) => ({
    ...task,
    detailLink: `/task-detail/${task._id}`,
    editLink: user.role !== "developer" && `/save-task/${task._id}`,
  })) || [];

  return (
    <ListTable
      items={enrichedTasks}
      columns={columns}
      totalPages={state.pagination?.totalPages || 0}
      onPageChange={fetchList}
      onDelete={ user.role !== "developer" && deleteTask }
      addLink={ user.role !== "developer" && `/save-task`}
      addLabel="Add Task"
      emptyMessage="No tasks found"
      emptyIcon="fas fa-folder-open"
      alertComponent={TaskAlert}
      title="Tasks"
      subtitle="Manage and track all tasks"
    />
  );
};

export default Tasks;