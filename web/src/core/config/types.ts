export interface ModelConfig {
  basic: string[];
  reasoning: string[];
}

export interface RagConfig {
  provider: string;
}

export interface OpenAgentConfig {
  rag: RagConfig;
  models: ModelConfig;
}
