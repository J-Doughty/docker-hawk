import { useCallback, useEffect, useState } from "react";

import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";

import { ContainerDetails } from "../../../types/tauri/commands/docker/ContainerSummary";
import PrimaryPageLayout from "../../shared/layout/primaryPageLayout";

import ContainersTable from "./containersTable";

export interface DockerContainerSummary extends ContainerDetails {
  key: string;
  name?: string;
  composeProject?: string;
}

const formatContainerName = (names?: string[]) => {
  const primaryName = names?.[0];

  if (!primaryName) {
    return undefined;
  }

  return primaryName.charAt(0) === "/" ? primaryName.substring(1) : primaryName;
};

const mapContainers = (
  containers: ContainerDetails[],
): DockerContainerSummary[] =>
  containers.map((container) => ({
    ...container,
    // TODO do all of this on the rust side
    key: container.id ?? crypto.randomUUID(),
    name: formatContainerName(container.name ? [container.name]: undefined),
    composeProject: container.project
  }));

function ContainerList() {
  const [containers, setContainers] = useState<
    DockerContainerSummary[] | undefined
  >();

  listen<DockerContainerSummary[]>("containers-updated", (event) => {
    setContainers(mapContainers(event.payload ?? []));
  });

  const getContainers = useCallback(async () => {
    // TODO extract these invoke functions out to a common file
    const dockerContainers = await invoke<ContainerDetails[] | undefined>(
      "list_containers",
    );

    setContainers(mapContainers(dockerContainers ?? []));
  }, []);

  useEffect(() => {
    getContainers();
  }, []);

  return (
    <PrimaryPageLayout>
      <section className="h-100 overflow-hidden">
        {containers && (
          <ContainersTable
            containers={containers}
            refreshData={getContainers}
          />
        )}
      </section>
    </PrimaryPageLayout>
  );
}

export default ContainerList;
