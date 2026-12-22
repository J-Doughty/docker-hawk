use std::collections::{HashMap, HashSet};

use bollard::{models::ContainerSummary, models::ContainerSummaryStateEnum, models::MountPoint};
use jiff::Timestamp;

#[derive(serde::Serialize)]
pub struct PortMapping {
    private: u16,
    public: u16,
}

#[derive(serde::Serialize)]
pub struct ContainerDetails {
    pub id: Option<String>,
    pub names: Option<Vec<String>>,
    pub name: Option<String>,
    pub image: Option<String>,
    pub image_id: Option<String>,
    pub state: Option<ContainerSummaryStateEnum>,
    pub status: Option<String>,
    pub size: Option<i64>,
    pub cmd: Option<String>,
    pub created_at: Option<String>,
    pub ports: Vec<PortMapping>,
    // TODO we should map this in the future
    pub labels: Option<HashMap<String, String>>,
    pub project: Option<String>,
    pub mounts: Option<Vec<MountPoint>>,
}

impl ContainerDetails {
    pub fn from(container_summary: ContainerSummary) -> Self {
        let created_at_date: Option<String> = container_summary
            .created
            .and_then(|created_at| Timestamp::from_millisecond(created_at * 1000).ok())
            .map(|timestamp| timestamp.to_string());

        let mut unique_port_mappings: HashSet<(u16, u16)> = HashSet::new();

        for port in container_summary.ports.unwrap_or_default().iter() {
            if let Some(public_port) = port.public_port {
                unique_port_mappings.insert((port.private_port, public_port));
            }
        }

        let port_mappings = unique_port_mappings
            .iter()
            .map(|port_data| PortMapping {
                private: port_data.0,
                public: port_data.1,
            })
            .collect();

        return ContainerDetails {
            id: container_summary.id,
            // TODO this cloning is not best practice
            names: container_summary.names.clone(),
            name: container_summary
                .names
                .as_ref()
                .and_then(|v| v.first().cloned()),
            image: container_summary.image,
            image_id: container_summary.image_id,
            state: container_summary.state,
            status: container_summary.status,
            size: container_summary.size_root_fs,
            cmd: container_summary.command,
            created_at: created_at_date,
            ports: port_mappings,
            labels: container_summary.labels.clone(),
            project: container_summary
                .labels
                .and_then(|labels| labels.get("com.docker.compose.project").cloned()),
            mounts: container_summary.mounts,
        };
    }
}
