class Api::V1::Accounts::Conversations::AssignmentsController < Api::V1::Accounts::Conversations::BaseController
  # assigns agent/team to a conversation (assignee_id can be present or null for unassign)
  def create
    if agent_bot_assignment? || params.include?(:assignee_id) || params.include?('assignee_id')
      set_agent
    elsif params[:team_id].present? || params.include?('team_id')
      set_team
    else
      render json: nil
    end
  end

  private

  def set_agent
    post_handoff_summary_if_assigning_agent
    resource = Conversations::AssignmentService.new(
      conversation: @conversation,
      assignee_id: params[:assignee_id],
      assignee_type: params[:assignee_type]
    ).perform

    render_agent(resource)
  end

  def render_agent(resource)
    case resource
    when User
      render partial: 'api/v1/models/agent', formats: [:json], locals: { resource: resource }
    when AgentBot
      render partial: 'api/v1/models/agent_bot_slim', formats: [:json], locals: { resource: resource }
    else
      render json: nil
    end
  end

  def set_team
    post_handoff_summary_if_assigning_team
    @team = Current.account.teams.find_by(id: params[:team_id])
    @conversation.update!(team: @team)
    render json: @team
  end

  def post_handoff_summary_if_assigning_agent
    return if params[:assignee_id].blank? || agent_bot_assignment?

    post_handoff_summary_private_note
  end

  def post_handoff_summary_if_assigning_team
    return if params[:team_id].blank?

    post_handoff_summary_private_note
  end

  def post_handoff_summary_private_note
    Conversations::HandoffSummaryNoteService.new(
      conversation: @conversation,
      user: Current.user
    ).post
  end

  def agent_bot_assignment?
    params[:assignee_type].to_s == 'AgentBot'
  end
end
