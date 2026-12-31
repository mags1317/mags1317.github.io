---
id: computer-vision
title: AI-Assisted Computer Vision Annotation Platform
status: Enterprise case study
href: /projects/computer-vision/
caseStudyDescription: 'A confidential-by-design case study of an AI-assisted image annotation platform.'
card:
  category: Solution architecture
  summary: Connecting computer vision with human validation.
  detailTitle: Designing for the image lifecycle.
  details: Event-driven processing, proactive thumbnail generation, human-in-the-loop workflows and real-time state updates.
  tags: Azure · Event-driven architecture · SignalR · Computer vision
---

Designed and developed a cloud-native platform for AI-assisted image annotation, contributing to the architecture of an event-driven processing pipeline, data modeling, image lifecycle management, and human-in-the-loop workflows. Independently designed proactive thumbnail generation to optimize image delivery and introduced real-time synchronization through SignalR. Implemented the solution within existing enterprise identity, role-based authorization, and network security standards.

## The problem

The application needed to let users review incoming images, request annotations from a trained computer vision model, accept or reject suggestions, and add manual annotations. The workflow also needed to make manually annotated examples available for potential future model retraining.

## Conceptual workflow

1. An incoming image triggers event-driven processing, generating a thumbnail and recording references to the image and thumbnail.
2. The gallery loads thumbnails first, so the full-resolution files are not required for the initial view.
3. A user requests a model suggestion or annotates the image manually.
4. Human review determines whether the image is accepted or manually annotated. The system records the lifecycle state and annotation references.
5. Manual annotations and their corresponding original images are made available for potential retraining. Real-time notifications keep the gallery and image states synchronized.

## Architectural contributions

**Decisions I owned:** proactive thumbnail generation and real-time updates through SignalR. The first reduces the amount of image data required for the initial gallery view; the second keeps the interface current without requiring a manual refresh.

**Collaborative decisions:** event-driven processing with Event Grid and Azure Functions, data modeling and image lifecycle states, human validation and preparation for future retraining.

**Existing enterprise standards:** identity, role-based authorization and network security. The solution was implemented within these standards rather than claiming their design as my own.

## Scope of this case study

This is a conceptual description. Client and internal application names, corporate diagrams, customer data, image samples, infrastructure configurations, security details and unapproved metrics are intentionally excluded. The workflow describes design decisions, not measured performance or completed model retraining.
