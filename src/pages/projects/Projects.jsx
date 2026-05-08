import { useContext } from "react";
import { ProjectContext } from "../../context/ProjectContext";
import ListTable from "../../components/ListTable";
import AlertMessage from "./ProjectAlert";
import { getBadgeClass } from "../../utils/badgeUtils";

const Projects = () => {
  const { state, fetchList, deleteProject } = useContext(ProjectContext);

  const columns = [
    {
      key: "title",
      label: "Title",
      accessor: (row) => row.title,
      className: "fw-semibold text-capitalize",
    },
    {
      key: "manager",
      label: "Manager",
      accessor: (row) => row.managerInfo?.name,
    },
    {
      key: "client",
      label: "Client",
      accessor: (row) => row.clientInfo?.name,
    },
    {
      key: "deadline",
      label: "Deadline",
      accessor: (row) => row.deadline,
      type: "date",
    },
    {
      key: "status",
      label: "Status",
      accessor: (row) => row.status,
      type: "badge",
      getBadgeClass: (value) => getBadgeClass(value, "projectStatus"),
    },
  ];

  const enrichedProjects = state.projects?.map((project) => ({
    ...project,
    detailLink: `/project-detail/${project._id}`,
    editLink: `/save-project/${project._id}`,
  })) || [];

  return (
    <ListTable
      items={enrichedProjects}
      columns={columns}
      totalPages={state.pagination?.totalPages || 0}
      onPageChange={fetchList}
      onDelete={deleteProject}
      addLink="/save-project"
      addLabel="Add Project"
      emptyMessage="No projects found"
      emptyIcon="fas fa-folder-open"
      alertComponent={AlertMessage}
      title="Projects"
      subtitle="Manage all your projects here"
    />
  );
};

export default Projects;