---
layout: archive
title: "CV"
permalink: /cv/
author_profile: true
body_class: profile-cv
redirect_from:
  - /resume
---

{% include base_path %}

Education
======
* Ph.D in Industrial Engineering, Purdue University, 2027 (expected)
* B.S. in Information Systems, University of Florida, 2023

Work experience
======
<ol class="tl work" aria-labelledby="work-experience" role="list">
  {% for job in site.data.cv_work %}
  <li class="row{% if job.current %} is-current{% endif %}">
    <div class="date">{{ job.dates | escape }}</div>
    <div class="entry">
      {% assign logo_path = job.logo | prepend: '/images/logos/' %}
      <img class="logo" src="{{ logo_path | relative_url }}" alt="">
      <div>
        <h3 class="role">{{ job.role | escape }}{% if job.intern %} <span class="pill">INTERN</span>{% endif %}</h3>
        <div class="org">{{ job.organization | escape }}</div>
        <div class="sup">{{ job.supervision | markdownify }}</div>
      </div>
    </div>
  </li>
  {% endfor %}
</ol>


<!--
  
Skills
======
* Skill 1
* Skill 2
  * Sub-skill 2.1
  * Sub-skill 2.2
  * Sub-skill 2.3
* Skill 3

Publications
======
  <ul>{% for post in site.publications reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>
  
Talks
======
  <ul>{% for post in site.talks reversed %}
    {% include archive-single-talk-cv.html  %}
  {% endfor %}</ul>
  
Teaching
======
  <ul>{% for post in site.teaching reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>


Service and leadership
======
* Currently signed in to 43 different slack teams
  -->

Grants and Research Support
======
* NSF ACCESS Discover Research Computing Allocation, CIS261243
  * Clinically Meaningful Temporal Segments of Long Unstructured Laparoscopic Robotic Videos
  * PI: Vaneet Aggarwal; **Co-PI: Peiran Liu**, Purdue University. Awarded 750,000 ACCESS Credits for GPU/HPC computing resources to support AI-based temporal segmentation and analysis of long unstructured laparoscopic robotic surgery videos.
  * July 2026 - July 2027.

Reviewer for
======
* IEEE Transactions on Human Machine Systems
* IEEE Transactions on Neural Networks and Learning Systems
* IEEE Transactions on Intelligent Transportation Systems

Undergraduates Mentored
======
* Lakshmi S Darapureddy
* [Abhay Tharakan](https://www.linkedin.com/in/abhay-tharakan/)
* Haochen Feng
* Che Liu
* [Aqib M Abdullah](https://www.linkedin.com/in/aqib-muhammad-a-00727a1b1/)
* [Yizheng Jiang](https://www.linkedin.com/in/yizheng-jiang/)
* [Saswat K Una](https://www.linkedin.com/in/saswat-una/)
