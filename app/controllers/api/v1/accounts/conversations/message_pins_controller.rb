class Api::V1::Accounts::Conversations::MessagePinsController < Api::V1::Accounts::Conversations::BaseController
  before_action :message, only: [:create, :destroy]

  def index
    @message_pins = @conversation.conversation_message_pins.includes(:message, :user).latest_first
  end

  def create
    @message_pin = @conversation.conversation_message_pins.find_or_initialize_by(message: @message)
    @message_pin.account = Current.account
    @message_pin.user = Current.user
    @message_pin.save!
    @conversation.dispatch_conversation_updated_event
  end

  def destroy
    @message_pin = @conversation.conversation_message_pins.find_by(message: @message)
    @message_pin&.destroy!
    @conversation.dispatch_conversation_updated_event
    head :ok
  end

  private

  def message
    @message ||= @conversation.messages.find(permitted_params[:message_id])
  end

  def permitted_params
    params.permit(:message_id)
  end
end
