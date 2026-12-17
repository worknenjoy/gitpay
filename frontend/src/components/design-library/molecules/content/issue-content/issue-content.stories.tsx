import React from 'react'
import IssueContent from './issue-content'

export default {
  title: 'Design Library/Molecules/Content/IssueContent',
  component: IssueContent
}

const Template = (args) => <IssueContent {...args} />

export const Default = Template.bind({})
Default.args = {
  logged: true,
  user: {
    completed: true,
    data: {
      id: 1,
      name: 'John Doe',
      avatar: 'https://via.placeholder.com/150'
    }
  },
  task: {
    completed: true,
    data: {
      id: 1,
      provider: 'github',
      title: 'Sample Issue',
      description: 'This is a sample issue description.',
      metadata: {
        issue: {
          user: {
            login: 'octocat',
            avatar_url: 'https://avatars.githubusercontent.com/u/1?v=4'
          }
        },
        labels: [
          { id: 1, name: 'bug', color: '#d73a4a' },
          { id: 2, name: 'enhancement', color: '#a2eeef' },
          { id: 3, name: 'documentation', color: '#0075ca' }
        ]
      }
    }
  },
  organization: {
    completed: true,
    data: {
      name: 'Organization Name'
    }
  },
  project: {
    completed: true,
    data: {
      name: 'Project Name'
    }
  },
  updateTask: () => console.error('Task updated'),
  reportTask: () => console.error('Task reported')
}

export const Loading = Template.bind({})
Loading.args = {
  logged: true,
  user: {
    completed: false,
    data: {
      id: 1,
      name: 'John Doe',
      avatar: 'https://via.placeholder.com/150'
    }
  },
  task: {
    completed: false,
    data: {}
  }
}

/** Redesign: Solutions tab with the solutions sent, Message in the header. */
export const WithSolutions = Template.bind({})
WithSolutions.args = {
  ...Default.args,
  onMessage: () => {},
  solutions: [
    {
      id: 1,
      author: { name: 'alexanmtz' },
      pullRequest: {
        number: 3102,
        title: 'Boards: stick posts to the top of the feed',
        url: 'https://github.com/RetroShare/RetroShare/pull/3102',
        state: 'merged'
      },
      sentAt: '2026-11-21',
      payout: 'ready'
    }
  ]
}

export const DeletedOnGithub = Template.bind({})
DeletedOnGithub.args = {
  ...Default.args,
  task: {
    ...Default.args.task,
    data: { ...Default.args.task.data, provider_status: 'deleted' }
  }
}

export const UnavailableOnGithub = Template.bind({})
UnavailableOnGithub.args = {
  ...Default.args,
  task: {
    ...Default.args.task,
    data: { ...Default.args.task.data, provider_status: 'unavailable' }
  }
}
