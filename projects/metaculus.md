# Metaculus AI Forecasting Bot

<p class="meta"><span>{{ $frontmatter.readingTime}} min read </span><span>Last Updated: 14/12/2026</span></p>

[Summer 2026 FutureEval Bot Tournament](https://www.metaculus.com/tournament/summer-futureeval-2026/): 24th out of 192

[Fall 2026 FutureEval Bot Tournament](https://www.metaculus.com/tournament/fall-futureeval-2026/): 49th out of 749 [Ongoing]

## Personal Advice for Botmakers

::: info so ehm...
Before you continue reading, as you can tell, I am not close to being highest on the leaderboard and there are many first-timers who entered the tournament in the past few months who have hugely outperformed me. As such, take my advice with a grain of salt. Not everything may apply to you. Your bot will be different from mine. If you agree/disagree on any of the points above, I would love to hear your thoughts so just drop me a DM.
:::

### 1. Take care of edge cases

As you are improving your research pipeline, it is always important to deal with edge cases that are likely to cost your heavily.

**Example 1:**
![Really bad question](/public/images/metaculus/poorly_forecasted_qn.png)
This was an especially bad performance from my bot. To be honest, I can't remember what was the exact cause of the problem. The sample forecast bot provided by Metaculus would have probably dealt with unit issues but don't be too surprised if some questions cost you heavily.

![they tried](/public/images/metaculus/cheese.png)
I remember faintly that some other bots were clever and realised that certain resolution webpages have a different number of significant figures (SF) from what Metaculus used in the numeric/discrete question. As such, they assumed that the result can only be resolved to the SF shown on the resolution source. Unfortunately, their prediction didn't really pay off.

Besides unit issues, there are cases for numeric questions which involve counting the number of tornadoes/boats/encounters/etc and often times, there would already be a lower bound. Giving your LLM model the ability to choose a lower bound would make your forecast much better.

### 2. Pick the right model for the job

This is actually a topic that I have been having problems with for a really long time. Because I rely on Metaculus' credits through OpenRouter, I have a limited amount of it, just like most of you. I will split the discussion into research model and forecast judgement model.

For forecast model, you would always want to pick the best frontier models. Astra and Fable would cost you an arm and a leg, especially if your research is huge. Since the beginning, I have always been using Claude models, but since Summer 2026 Season, I have decided to aggregate across models from different companies. I used Astra, Sol, Opus, Fable. However, after running for many questions, I realised that Astra and Sol simply could not construct good CDFs and so I gave up on Astra and just had Sol with lower weightage just to have more variance in my forecast. I can't tell if my prompt is not well-designed for OpenAI models or if it is simply that OpenAI models are not trained well on constructing distributions. I have tested with Fable and Opus and as you can imagine, Fable performed better than Opus. If you are on a tight budget, I think it is reasonable to stick to Opus as the points you gain from using Fable is not worth the 4-5x increase in cost.

As for research, this would be an interesting discussion. In Spring and Summer 2026 Seasons, I used Sonnet whenever I needed some decision made during the research phase. You may have read from a [blog post](https://thonks.substack.com/p/one-shot-is-not-enough?r=61p2s) by the maker of Smingers that you should have agentic research and I think by now, basically everyone knows that. As you can imagine, multi-shot research would require a model to decide what else to read up and if you want to perform a comprehensive amount of research, you would need a lot of OpenRouter tokens.

As such, API credits was a huge limiting factor for me and so, once I started university, I switched over to the free LLM service provided. The service provided free access to open-source models and with how strong open-source models have been, it was a possible switch. As you can see from the [Artificial Intelligence benchmark](https://artificialanalysis.ai/), Sonnet is actually quite high on general intelligence and so open-source models are definitely a step down. I have a lot of problems with trying to get it to work and I think it took up time that I could have spent improving the research.

Back to the topic, if you have to pick a model, always pick the best frontier models available right now for LLM calls that require judgement like the final forecast. If it's research that do not require significant amount of thinking, just default to a cheaper model. Nothing mind-blowing.

### 3. Avoid relying on prompt engineering

There's a high chance that you are not going to be reading the research/forecast comments that your bot wrote. I personally have grown tired of reading AI text and always ask it to never give a reply longer than a paragraph unless appropriate. As such, when analyzing the forecast your bot made, if your code assistant wrote some reply telling you what the problem and the solution, there is a chance that you might have received a solution that involves changing the prompt. Don't do that.

Changing the prompt to fix the problem is like putting a bandaid onto a kid's knee after he tripped over a stone. Sometimes, the code assistant would suggest solutions that are clearly specific to the question or that type of questions which annoys me to no end. To fix the problem, I think it is better to look at how your research in general could be improved. Trying to resolve one specific problem might cause your overall research to worsen.

### 4. Cross-reference to the best forecasters

Once again, as you may already know, you are able to view the comments written by other forecasters. Reading the comments written by the best performing forecasters is honestly the best way to improve the bot. Of course, don't read it yourself. Ask Claude in Chrome to collate the comments and then see how yours differ from theirs. This would help you to generate better ideas to improve your bot's forecast pipeline.

I also like to create a table of the top 10 forecasters, check out what forecasts they give for each question. If their forecasts consistently differ significantly from the CP, there is a high chance that they know something that the rest do not because of their better research pipelines. Just because your forecast is close to the CP does not mean it is a good forecast.

**Over time**, you can probably sense when your bot is actually producing better forecast. You may or may not realise it, but simply putting the question info into the web version of Claude Opus will actually give you quite a decent forecast. I would even have a few questions perform worse than the web version of Claude because it missed a vital evidence.
