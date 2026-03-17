# Generates a structured handoff summary (customer intent, sentiment, key issues, next steps)
# for when a conversation is assigned to another agent or team. Used by AssignmentsController
# to post an "AI Generated" private note before performing the assignment.
class Captain::HandoffSummaryService < Captain::BaseTaskService
  pattr_initialize [:account!, :conversation_display_id!]

  # @return [Hash] { message: String } on success, { error: String } on failure
  def perform
    make_api_call(
      model: GPT_MODEL,
      messages: [
        { role: 'system', content: prompt_from_file('handoff_summary') },
        { role: 'user', content: conversation.to_llm_text(include_private_messages: true) }
      ]
    )
  end

  private

  def event_name
    'handoff_summary'
  end
end
