# Posts an "AI Generated handoff summary" private note on a conversation.
# Used when assigning to an agent or team (single assignment or bulk). Calls LLM when Captain
# is enabled; otherwise posts a fallback message. Never raises (logs and returns).
class Conversations::HandoffSummaryNoteService
  pattr_initialize [:conversation!, :user!]

  def post
    result = Captain::HandoffSummaryService.new(
      account: conversation.account,
      conversation_display_id: conversation.display_id
    ).perform

    content = if result[:message].present?
                "**AI Generated handoff summary**\n\n#{result[:message]}"
              else
                "**AI Generated handoff summary**\n\n*Summary could not be generated. " \
                  'Enable Captain and configure an LLM API key for your account to get automatic summaries.*'
              end
    Messages::MessageBuilder.new(user, conversation.reload, { content: content, private: true }).perform
  rescue StandardError => e
    ChatwootExceptionTracker.new(e, account: conversation.account).capture_exception
  end
end
