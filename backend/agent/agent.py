from langchain.agents import initialize_agent, AgentType
from langchain_openai import ChatOpenAI
from agent.tools import get_all_tools
from config import settings

llm = ChatOpenAI(
    model="gpt-4o",
    temperature=0,
    openai_api_key=settings.openai_api_key,
)

def run_agent(user_prompt: str) -> str:
    tools = get_all_tools()
    agent = initialize_agent(
        tools,
        llm,
        agent=AgentType.OPENAI_FUNCTIONS,
        verbose=True,
    )
    return agent.run(user_prompt)
