---
client: Claude for Windows Claude 6.28899.6 (2f5fc5) 2026-11-20T22:01:14.000Z
model: claude-sonnet-5.5 
effort: medium 
permission mode: manual
settings: "extended thinking off; memory off; no project; no custom instructions"
date: 2026-11-27
plugin_path: "Customize > Plugins > Add marketplace (eachlabs/plugin)"
plugin_connect_seconds: 360
search_models_returns_cost: partial (to verify)
tool_list_source: "asked the agent (agent wrote _tools.md)"
finding: 74 tools, 12 skills
---

# Run setup
Recorded once, before the first task run. See `evals/RUN_GUIDE.md`, step 0.

## Client defaults switched on
(Built-in tools the client enables by default, for example web search. List them; switch off what you can.)
- Claude in Chrome
- Google Drive
- File read/write tools in the session (scratch workspace)

## Plugin connection (F-011)
- Path tried first (dashboard MCP page): Customize > Plugins > Add marketplace (eachlabs/plugin)
- Did it work? Partly. Plugin and skills were added in seconds, but the connector stayed "not connected". No Connect button was shown.
- Path tried second: `/mcp` in a chat offered "connect"; OAuth completed and tools loaded in that chat. The plugin page still shows "not connected". Docs path (Customize > Connectors) not tried.

## Tool list (verbatim)
Tool list is too long. So it is in a separate file: runs/_tools.md

## Skills (verbatim)
- eachlabs:bytedance-seedance-2-0: "Generate cinematic videos with native synchronized audio using ByteDance Seedance 2.0 (Fast) via EachLabs. Supports text-to-video (bytedance-seedance-2-0-text-to-video-fast) and image-to-video (bytedance-seedance-2-0-image-to-video-fast). Use when the user specifically asks for Seedance 2.0, wants native audio with the video, realistic physics, director-level camera control, or 4–15 second clips up to 720p. Use for any request to create a video, with its sound, from text or an image: generate or animate it with each::labs."

- eachlabs:eachlabs-face-swap: "Swap faces between images using EachLabs AI. Use when the user wants to replace or swap faces in photos. Use for any request to swap or replace a face in an image or a video with each::labs."

- eachlabs:eachlabs-fashion-ai: "Generate fashion model imagery, virtual try-on, runway videos, and campaign visuals using EachLabs AI. Use when the user needs fashion content, model photography, or virtual try-on. Use for any request to create or change fashion images or videos: generate, restyle, try clothes on or animate them with each::labs."

- eachlabs:eachlabs-image-edit: "Edit, transform, upscale, and enhance images using EachLabs AI models. Supports image editing, style transfer, background removal, upscaling, inpainting, face swap, virtual try-on, 3D generation, and image analysis. Use when the user wants to edit or transform existing images. Use for any request to change an image: edit, restyle, retouch, upscale, remove or replace a background, or try clothes on with each::labs."

- eachlabs:eachlabs-image-generation: "Generate new images from text prompts using EachLabs AI models. Supports text-to-image with multiple model families including Flux, GPT Image, Gemini, Imagen, Seedream, and more. Use when the user wants to create new images from text. For editing existing images, see eachlabs-image-edit. Use for any request to create a new image from text with each::labs."

- eachlabs:eachlabs-music: "Generate songs, instrumentals, lyrics, and podcasts using EachLabs Mureka AI models. Also supports song extension, stem separation, and song recognition. Use when the user wants to create music, lyrics, or audio content. Use for any request to create or change music or other audio: generate a song, an instrumental, lyrics or a podcast, extend a song or split it into stems with each::labs."

- eachlabs:eachlabs-product-visuals: "Generate professional e-commerce product photography and videos using EachLabs AI models. Product shots, background replacement, lifestyle scenes, and 360-degree views. Use when the user needs product images for e-commerce or marketing. Use for any request to create or change product images or videos: generate, restyle, replace a background or animate them with each::labs."

- eachlabs:eachlabs-video-edit: "Edit, transform, extend, upscale, and enhance videos using EachLabs AI models. Supports lip sync, video translation, subtitle generation, audio merging, style transfer, and video extension. Use when the user wants to edit or transform existing video content. Use for any request to change a video: edit, restyle, extend, upscale, lip-sync, translate, subtitle or add audio to it with each::labs."

- eachlabs:eachlabs-video-generation: "Generate new videos from text prompts, images, or reference inputs using EachLabs AI models. Supports text-to-video, image-to-video, transitions, motion control, talking head, and avatar generation. Use when the user wants to create new video content. For editing existing videos, see eachlabs-video-edit. Use for any request to create a new video from text, an image or a reference: generate or animate it with each::labs."

- eachlabs:eachlabs-voice-audio: "Text-to-speech, speech-to-text, voice conversion, and audio processing using EachLabs AI models. Supports ElevenLabs TTS, Whisper transcription with diarization, and RVC voice conversion. Use when the user needs TTS, transcription, or voice conversion. Use for any request to create or change speech and voice audio: generate speech, transcribe it or convert a voice with each::labs."

- eachlabs:eachlabs-workflows: "Run and inspect multi-step AI workflows that chain multiple EachLabs models into one call. List the organization's workflows, read a workflow's versions and inputs, trigger a version and read the execution's outputs. Use when the user wants to run an existing workflow or check one that is running, and whenever a task chains several models, reuses a fixed prompt, needs a fallback model, runs steps in parallel, routes on a condition, or calls an HTTP API between model steps: check for a matching workflow before chaining models by hand. Building or editing workflows happens in the each::labs dashboard."

- eachlabs:gpt-image-v2: "Generate and edit images using OpenAI's GPT Image v2 via EachLabs. Supports text-to-image (gpt-image-v2-text-to-image) and instruction-based editing (gpt-image-v2-edit). Use when the user specifically asks for GPT Image 2 / OpenAI image generation, or needs high-fidelity photorealism, precise text rendering, or reference-faithful edits. Use for any request to create or edit an image with GPT Image 2 on each::labs."

## Raw `search_models` response

Query: `text to video`

The result (155,246 characters) exceeded the client's tool-result limit; the client saved it to a file and returned only an error notice to the agent. Full result: `_search_models_text-to-video.txt`.

Does it include cost? Partial. None of the 50 text-to-video entries in this file has a price field, but agents in K2 and K3 quoted prices read only from search_models results, so some entries carry price data. To verify in Session 04.

## Changes during the runs

From K3 on, the tool-call list is collected with a post-run follow-up question to the agent ([`../templates/followup-toollist.txt`](../templates/followup-toollist.txt), sent as a separate message after the final answer was copied; never part of the first message), then checked against the client's call count. K1–K2 were transcribed by hand.