export type Lesson = {
  id: string;
  number: string;
  title: string;
  description: string;
  introduction: string;
  steps: { title: string; text: string }[];
  takeaway: string;
};

export type LessonCategory = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  lessons: Lesson[];
};

export const categories: LessonCategory[] = [
  {
    id: 'getting-started', number: '01', title: 'Getting started', shortTitle: 'Getting started',
    description: 'Get to know the network and find your first opportunity.',
    lessons: [
      {
        id: 'what-is-clipping', number: '01.01', title: 'What Is Clipping?',
        description: 'Understand the craft behind the clips filling your feed.',
        introduction: 'Clipping means turning a longer video or stream into a shorter, self-contained moment. A good clip captures something interesting and makes it easy to understand without watching the original.',
        steps: [
          { title: 'Find the moment', text: 'Look for a clear highlight: an unexpected reaction, a useful tip, a funny exchange, or a satisfying achievement. The moment should have a reason to exist on its own.' },
          { title: 'Shape a short story', text: 'Give the clip enough context to make sense, then remove pauses or repetition that do not add value. Keep the important action and its payoff.' },
          { title: 'Respect the source', text: 'Use content you created or have permission to edit. Campaign participation does not automatically grant permission to reuse unrelated content. Check the source and campaign brief.' },
        ],
        takeaway: 'A useful clip is a complete moment, not just a shorter video.',
      },
      {
        id: 'how-clipblox-works', number: '01.02', title: 'How Does ClipBlox Work?',
        description: 'See how content, creators, and campaigns connect.',
        introduction: 'ClipBlox connects Roblox-focused creators and clippers with content opportunities. Discord is the main place for official announcements, campaign instructions, and support.',
        steps: [
          { title: 'Join the network', text: 'Enter the official Discord and explore Whop. Read the server guidance so you know where announcements, support, and campaign information belong.' },
          { title: 'Choose an opportunity', text: 'Review an available campaign and its eligibility, approved source material, deadlines, and posting instructions. Only participate when you can follow the brief.' },
          { title: 'Create, publish, submit', text: 'Edit your clip, publish it according to the campaign instructions, and submit the requested link or evidence through the official workflow. Ask for clarification when needed.' },
        ],
        takeaway: 'The campaign brief—not a general tutorial—defines the requirements for your submission.',
      },
      {
        id: 'join-discord', number: '01.03', title: 'How to Join Our Discord Server',
        description: 'Your first step into the ClipBlox community.',
        introduction: 'Discord is the community and coordination hub for ClipBlox. You can join from any Join ClipBlox button on this website.',
        steps: [
          { title: 'Open the official invitation', text: 'Use the Join ClipBlox link to open discord.gg/Z5Gt5Rvgd9. Sign in to your Discord account or create one using Discord’s own signup process.' },
          { title: 'Read the server guidance', text: 'After joining, review the welcome information, rules, and available onboarding channels. Never share your password or authentication codes with another member.' },
          { title: 'Find announcements and support', text: 'Locate the official announcements channel and the ticket or support area. Use the appropriate channel for campaign questions or business inquiries.' },
        ],
        takeaway: 'Use official server channels for instructions; do not rely on copied messages or unsolicited direct messages.',
      },
      {
        id: 'find-campaigns', number: '01.04', title: 'How to Find Available Campaigns',
        description: 'Know where to look when a new opportunity drops.',
        introduction: 'Campaign availability changes. The official Discord announcements are the source for current opportunities rather than a static list on this website.',
        steps: [
          { title: 'Check official announcements', text: 'Open the ClipBlox Discord and read recent announcements. Look for clear instructions on how the opportunity works and where to find its full brief.' },
          { title: 'Read access requirements', text: 'Some opportunities are public to eligible members, while others are private or intended for selected creators. Check the stated eligibility and access process.' },
          { title: 'Ask before you begin', text: 'If a deadline, platform, or source requirement is unclear, ask through the campaign’s support channel before investing time in an edit.' },
        ],
        takeaway: 'A campaign announcement is not a guarantee of ongoing availability. Confirm current instructions first.',
      },
      {
        id: 'campaign-rules', number: '01.05', title: 'Understanding Campaign Rules and Requirements',
        description: 'Read the brief before you make the first cut.',
        introduction: 'Each campaign can have its own creative, publishing, and submission requirements. This lesson helps you organize your review; it does not replace any official brief.',
        steps: [
          { title: 'Identify the deliverable', text: 'Confirm the approved content source, required format, allowed platforms, and any requested mentions or disclosures. Do not assume instructions from another campaign apply.' },
          { title: 'Check the important details', text: 'Review eligibility, timing, content restrictions, and submission evidence. Look for the current official instructions and ask about conflicting or missing information.' },
          { title: 'Keep a simple checklist', text: 'Note what you need to deliver and where to submit it. Recheck the brief before publishing so your clip follows the latest approved guidance.' },
        ],
        takeaway: 'Never infer payout rates, eligibility, or campaign rules. Follow the official Discord campaign instructions.',
      },
    ],
  },
  {
    id: 'video-editing', number: '02', title: 'Video editing basics', shortTitle: 'Video editing',
    description: 'Build the editing habits that make a moment worth watching.',
    lessons: [
      {
        id: 'choose-moments', number: '02.01', title: 'Choosing the Right Moments to Clip',
        description: 'Find a clear highlight with a satisfying payoff.',
        introduction: 'Strong selection often matters more than elaborate editing. Your goal is to identify a moment that makes someone want to stop scrolling and keep watching.',
        steps: [
          { title: 'Watch for a change', text: 'Look for surprise, tension, a useful discovery, or a clear result. Mark the point where the moment becomes interesting and the point where it resolves.' },
          { title: 'Include just enough context', text: 'Start early enough that a new viewer understands what is happening, but avoid a long introduction. Add a short text explanation if the source alone is unclear.' },
          { title: 'Test the standalone moment', text: 'Watch the selection without the original video. If the payoff is confusing or the setup feels too long, adjust the in and out points.' },
        ],
        takeaway: 'Choose one clear idea per clip rather than squeezing several unrelated highlights together.',
      },
      {
        id: 'engaging-hooks', number: '02.02', title: 'Creating Engaging Hooks',
        description: 'Give viewers a reason to stay from the first frame.',
        introduction: 'A hook is the opening moment or message that creates curiosity. It should accurately represent the clip, not promise something the video never delivers.',
        steps: [
          { title: 'Lead with the interesting part', text: 'Open on visible action, a specific question, or a concise description of the situation. Avoid spending the opening seconds on an unrelated introduction.' },
          { title: 'Make the first text useful', text: 'Use a short, readable sentence that gives context or creates a genuine question. Keep it away from platform interface areas and the edges of the frame.' },
          { title: 'Deliver on the setup', text: 'Make sure the clip answers the question or completes the action you introduced. Remove any misleading wording or unnecessary delay before the payoff.' },
        ],
        takeaway: 'A good hook earns attention by being relevant and honest—not by making exaggerated claims.',
      },
      {
        id: 'edit-short-form', number: '02.03', title: 'Editing Short-Form Videos',
        description: 'Turn a promising selection into a clean, focused edit.',
        introduction: 'Short-form editing is about clarity, pacing, and purpose. Use the editor you are comfortable with; a careful cut is more valuable than an effect-heavy timeline.',
        steps: [
          { title: 'Build the rough cut', text: 'Place the essential context, action, and payoff in order. Remove dead air and repeated information while keeping dialogue and reactions understandable.' },
          { title: 'Refine the rhythm', text: 'Watch the sequence at normal speed. Tighten pauses only where they slow the story, and leave enough breathing room for a reaction or important sound.' },
          { title: 'Review the final frame', text: 'Check readability, audio balance, visual continuity, and export quality. Watch once on a phone to confirm the important details remain visible on a small screen.' },
        ],
        takeaway: 'Every cut should help the viewer understand, feel, or follow the moment more clearly.',
      },
      {
        id: 'subtitles-captions', number: '02.04', title: 'Adding Subtitles and Captions',
        description: 'Make dialogue readable, accurate, and easy to follow.',
        introduction: 'Captions make spoken content easier to follow, including when a viewer has the sound off. Accuracy and readable placement matter more than decorative styling.',
        steps: [
          { title: 'Start with an accurate transcript', text: 'Use your editor’s caption tools if available, then manually correct names, game terms, punctuation, and misheard words against the original audio.' },
          { title: 'Keep each line readable', text: 'Break longer sentences into short phrases. Use a clear font, consistent styling, and strong contrast or a subtle background for busy footage.' },
          { title: 'Check timing and safe areas', text: 'Sync text to speech and keep captions inside the visible area, clear of platform controls. Leave each line on screen long enough to read comfortably.' },
        ],
        takeaway: 'Always proofread automatic captions before publishing.',
      },
      {
        id: 'transitions-sound', number: '02.05', title: 'Using Transitions, Sound Effects, and Background Music',
        description: 'Add polish without getting in the way of the content.',
        introduction: 'Effects and audio should support the moment. A clean cut with well-balanced sound is often more effective than multiple transitions competing for attention.',
        steps: [
          { title: 'Use transitions with a purpose', text: 'Choose a transition when it clarifies a change in scene or energy. Avoid effects that hide important action or make the clip harder to follow.' },
          { title: 'Balance your audio', text: 'Keep dialogue understandable. Lower music during speech, avoid abrupt volume changes, and check the clip on both headphones and a phone speaker.' },
          { title: 'Confirm usage rights', text: 'Use audio you are allowed to use for the intended post. Check the campaign brief and the platform’s available music options; a trending sound is not automatically licensed for every account.' },
        ],
        takeaway: 'If an effect distracts from the moment, simplify it.',
      },
      {
        id: 'video-formatting', number: '02.06', title: 'Proper Video Formatting for TikTok, Instagram Reels, and YouTube Shorts',
        description: 'Export for the feed, not for the timeline.',
        introduction: 'Vertical short-form videos commonly use a 9:16 frame. A typical starting point is 1080 × 1920 in MP4, but the campaign brief and current platform requirements take priority.',
        steps: [
          { title: 'Set up the vertical frame', text: 'Use a 9:16 sequence unless the brief specifies otherwise. Reframe the gameplay and important subjects rather than stretching the original image.' },
          { title: 'Protect the interface safe areas', text: 'Keep key faces, action, and text away from the edges and areas covered by captions, profile names, and platform controls. Preview the actual upload screen.' },
          { title: 'Export and inspect', text: 'A common export is MP4 with H.264 video and AAC audio. Check the exported file for cropping, black bars, missing captions, and audio issues before uploading.' },
        ],
        takeaway: 'Follow campaign-specific format requirements and current platform guidance when they differ.',
      },
    ],
  },
  {
    id: 'publishing', number: '03', title: 'Publishing your clips', shortTitle: 'Publishing',
    description: 'Prepare, check, and publish with confidence.',
    lessons: [
      {
        id: 'prepare-publishing', number: '03.01', title: 'How to Prepare Videos for Publishing',
        description: 'A final quality check before your clip goes live.',
        introduction: 'A short pre-publish routine catches mistakes that are difficult to fix after viewers have seen your post. Review the actual exported video, not just the editing project.',
        steps: [
          { title: 'Watch the exported file', text: 'Play the entire clip from start to finish. Check the first frame, final payoff, subtitle accuracy, sound levels, and any accidental empty frames.' },
          { title: 'Check it against the brief', text: 'Confirm that the content source, format, required mentions, disclosures, and posting instructions match the current campaign guidance.' },
          { title: 'Prepare the post details', text: 'Draft a clear caption and gather any required assets or information. Save the final file with a recognizable name so you can find it later.' },
        ],
        takeaway: 'Check the file you will actually upload, on the device you will use if possible.',
      },
      {
        id: 'upload-correctly', number: '03.02', title: 'How to Upload Clips Correctly',
        description: 'Avoid preventable cropping and publishing mistakes.',
        introduction: 'Each platform has its own upload flow. A careful preview helps you catch placement, visibility, and processing issues before committing the post.',
        steps: [
          { title: 'Select the intended account', text: 'Confirm you are posting from the account required by the campaign, if one is specified. Check the selected video file before moving to the caption screen.' },
          { title: 'Review the platform preview', text: 'Inspect the cover frame, crop, caption placement, and audio. Make sure processing has finished and important details are not hidden behind the interface.' },
          { title: 'Verify the published result', text: 'After posting, open the actual public link. Confirm the video plays and its visibility matches the campaign instructions before submitting it.' },
        ],
        takeaway: 'Uploading is not complete until you have checked the published post.',
      },
      {
        id: 'captions-hashtags', number: '03.03', title: 'Understanding Captions, Hashtags, and Descriptions',
        description: 'Add useful context without adding noise.',
        introduction: 'Your post text helps viewers understand the clip and helps the right audience recognize its subject. Clear, relevant wording is more useful than unrelated hashtags.',
        steps: [
          { title: 'Describe the actual moment', text: 'Write a concise caption that reflects the video. Add a question or call to action only when it is relevant and does not misrepresent the content.' },
          { title: 'Use relevant tags', text: 'Choose hashtags and mentions that relate to the content and campaign. Follow the brief for required wording and avoid adding unrelated trending tags.' },
          { title: 'Include required disclosures', text: 'Follow applicable advertising disclosure requirements and the campaign brief. Make the relationship clear rather than hiding important disclosures in a long tag list.' },
        ],
        takeaway: 'Clarity and relevance come before hashtag quantity.',
      },
      {
        id: 'posting-requirements', number: '03.04', title: 'Following Campaign-Specific Posting Requirements',
        description: 'Keep your post aligned with the official campaign brief.',
        introduction: 'General editing advice cannot cover every campaign. Requirements can differ by brand, platform, content format, and participation type.',
        steps: [
          { title: 'Use the current official instructions', text: 'Read the relevant Discord campaign channel before publishing. Confirm timing, approved source assets, account requirements, and any mandatory post elements.' },
          { title: 'Do not copy another campaign’s checklist', text: 'A requirement that worked for a previous opportunity may not apply to this one. Treat each campaign as a separate brief.' },
          { title: 'Resolve uncertainty through support', text: 'Ask an official campaign moderator if instructions conflict or something is missing. Avoid guessing about eligibility, compensation, or submission rules.' },
        ],
        takeaway: 'Official Discord campaign instructions are the source of truth.',
      },
    ],
  },
  {
    id: 'submissions', number: '04', title: 'Submissions & performance', shortTitle: 'Submissions',
    description: 'Submit the right evidence and understand your performance.',
    lessons: [
      {
        id: 'submit-links', number: '04.01', title: 'How to Submit Published Video Links',
        description: 'Make your published work easy to find and review.',
        introduction: 'A submission usually starts with a link to the actual published post. The exact destination, required fields, and timing are defined by the campaign’s official workflow.',
        steps: [
          { title: 'Copy the post link', text: 'Use the platform’s share or copy-link option for the published video. Avoid linking to your profile, an editing draft, or an unrelated post.' },
          { title: 'Open and verify it', text: 'Check that the link goes to the correct clip and is accessible to reviewers. Confirm any campaign visibility requirements before submitting.' },
          { title: 'Use the official submission channel', text: 'Submit the link and any requested supporting information exactly as directed in Discord. Keep a copy of your submission and ask for help if you notice an error.' },
        ],
        takeaway: 'One correct, accessible post link is more useful than several unrelated URLs.',
      },
      {
        id: 'analytics-screenshots', number: '04.02', title: 'How to Provide Analytics Screenshots',
        description: 'Capture clear evidence without exposing private information.',
        introduction: 'Some campaigns request analytics evidence. Follow the requested format and timing; this guide does not establish a universal screenshot or reporting rule.',
        steps: [
          { title: 'Open the post’s own analytics', text: 'Use the platform’s insights for the specific published clip. Make sure you are looking at the correct post rather than account-wide totals.' },
          { title: 'Capture readable context', text: 'Include the information requested in the brief, such as the metric and relevant time context, without cropping away important labels. Follow the campaign’s capture instructions.' },
          { title: 'Protect private information', text: 'Hide unrelated personal details, private messages, security information, and account data that is not needed. Submit only through the official requested channel.' },
        ],
        takeaway: 'Only capture and share the analytics that the official campaign requests.',
      },
      {
        id: 'verified-views', number: '04.03', title: 'Understanding Verified Views',
        description: 'Know the difference between a platform count and a review.',
        introduction: 'A view shown by a social platform is not automatically an approved campaign result. Verification depends on the campaign’s own review process and eligibility requirements.',
        steps: [
          { title: 'Separate the numbers', text: 'Platform analytics show activity reported by that platform. Campaign review may also consider submission validity, content requirements, and other campaign-specific checks.' },
          { title: 'Read the campaign definition', text: 'Use the official brief to understand what counts and how it is reviewed. Do not assume a universal verification method or guaranteed payout from a view count.' },
          { title: 'Keep genuine records', text: 'Submit authentic links and evidence. Never alter analytics or use artificial engagement. Ask the campaign team to clarify a discrepancy through the proper channel.' },
        ],
        takeaway: 'Verified status and payout eligibility are determined by the official campaign process.',
      },
      {
        id: 'track-performance', number: '04.04', title: 'Tracking Your Video Performance',
        description: 'Use observations to make your next clip more effective.',
        introduction: 'Performance review is a learning tool. Look at your own content over time rather than treating a single post or someone else’s result as a guaranteed formula.',
        steps: [
          { title: 'Keep a simple record', text: 'Track the clip title, platform, publish date, hook approach, and the metrics available to you. Use consistent time windows when comparing your own posts.' },
          { title: 'Look for useful patterns', text: 'Review available retention, watch-time, and engagement information. Ask whether the opening was clear, the payoff arrived naturally, and the clip suited its audience.' },
          { title: 'Change one thing at a time', text: 'Test a clearer hook, tighter selection, or more readable captions in a future clip. Treat the result as an observation, not a promise of reach or earnings.' },
        ],
        takeaway: 'Use performance to improve your craft; results vary between clips and campaigns.',
      },
      {
        id: 'payout-guidelines', number: '04.05', title: 'Understanding Campaign Payout Guidelines',
        description: 'Find the right information before making assumptions.',
        introduction: 'ClipBlox does not use one universal payout rule for every opportunity. Compensation and eligibility depend on the individual campaign and its current official terms.',
        steps: [
          { title: 'Read the current campaign terms', text: 'Find the official Discord instructions covering eligibility, accepted submissions, any compensation structure, and the campaign’s review process.' },
          { title: 'Clarify before participating', text: 'If the terms are unclear, ask an authorized campaign team member through the official support or campaign channel. Do not rely on promises in unsolicited private messages.' },
          { title: 'Keep your submission records', text: 'Retain your published links, relevant evidence, and submission confirmation. For a question about a specific review or payment, contact the official team with the relevant context.' },
        ],
        takeaway: 'This website does not set payout rates or guarantees. Always refer to the official campaign guidelines.',
      },
    ],
  },
];

export const allLessons = categories.flatMap((category) => category.lessons);
