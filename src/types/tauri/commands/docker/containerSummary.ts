// interface Port {
//   PublicPort?: number;
//   PrivatePort?: number;
// }

export enum ContainerSummaryStateEnum {
  EMPTY = "",
  CREATED = "created",
  RUNNING = "running",
  PAUSED = "paused",
  RESTARTING = "restarting",
  EXITED = "exited",
  REMOVING = "removing",
  DEAD = "dead",
}

export interface ContainerDetails {
  id?: string;
  name?: string;
  names?: string[];
  image?: string;
  image_id?: string;
  command?: string;
  created_at?: number;
  // Private port, Public port TODO use a struct for this
  ports?: [number,number][];
  size?: number;
  state?: ContainerSummaryStateEnum;
  status?: string;
  project?: string,
  labels?: Record<string, string>;
}
