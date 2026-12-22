use bollard::{models::ContainerSummary, query_parameters::ListContainersOptions};

use crate::docker::container_details::ContainerDetails;
use crate::docker::DockerConnection;

pub async fn get_all_containers(
    docker: &DockerConnection,
    options: ListContainersOptions,
) -> Result<Vec<ContainerSummary>, String> {
    docker
        .client
        .list_containers(Some(options))
        .await
        .map_err(|err| format!("{err}"))
}

// TODO would need to do this in the event listener too
pub async fn map_container_details(containers: Vec<ContainerSummary>) -> Vec<ContainerDetails> {
    containers.into_iter().map(ContainerDetails::from).collect()
}
