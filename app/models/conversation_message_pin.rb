class ConversationMessagePin < ApplicationRecord
  belongs_to :account
  belongs_to :conversation
  belongs_to :message
  belongs_to :user

  validates :message_id, uniqueness: { scope: :conversation_id }
  validate :message_belongs_to_conversation
  validate :message_belongs_to_account

  scope :latest_first, -> { order(created_at: :desc) }

  private

  def message_belongs_to_conversation
    return if message.blank? || conversation.blank?
    return if message.conversation_id == conversation_id

    errors.add(:message, 'must belong to the selected conversation')
  end

  def message_belongs_to_account
    return if message.blank? || account.blank?
    return if message.account_id == account_id

    errors.add(:message, 'must belong to the selected account')
  end
end
