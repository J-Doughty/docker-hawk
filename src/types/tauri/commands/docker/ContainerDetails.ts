interface PortMapping {
  private?: number;
  public?: number;
}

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
  key: string,
  id?: string;
  name?: string;
  names?: string[];
  image?: string;
  image_id?: string;
  command?: string;
  created_at?: number;
  ports?: PortMapping[];
  size?: number;
  state?: ContainerSummaryStateEnum;
  status?: string;
  project?: string,
  labels?: Record<string, string>;
}
