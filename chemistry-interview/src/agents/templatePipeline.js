import { run as runTopicAgent } from './topicAgent.js'
import { run as runDesignAgent } from './designAgent.js'
import { run as runExplainAgent } from './explainAgent.js'
import { run as runValidatorAgent } from './validatorAgent.js'

export async function runTemplateGenerationPipeline(input = {}) {
  const topic = await runTopicAgent(input)
  const teachingDesign = await runDesignAgent(topic)
  const explanation = await runExplainAgent(teachingDesign)
  const validation = await runValidatorAgent(teachingDesign)

  return {
    topic,
    teachingDesign,
    explanation,
    validation,
    flow: ['Topic Generator', 'Design Generator', 'Explanation Agent', 'Validator Agent']
  }
}
