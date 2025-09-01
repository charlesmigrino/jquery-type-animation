/*!
 * jQuery Type Animation Plugin v1.0.0
 * https://github.com/charlesmigrino/jquery-type-animation/
 *
 * Copyright (c) 2025 Charles Migrino
 * Released under the MIT License
 *
 * Description:
 * A lightweight jQuery plugin for typewriter-style text animations.
 */

function animate_type(container, html_or_text, speed)
{
  var speed = speed || 5;
  var type_index = 0;
  var debouncer;
  var closing_tag_stack = [];
  var mem_html = '';
  const void_tags = new Set(['<br>','<hr>','<img>','<input>','<meta>','<link>','<source>','<embed>','<area>','<col>','<base>']);

  const type_fct = function() {
    if (type_index < html_or_text.length) {
      const next_char = html_or_text[type_index];
      if (next_char == '<') {
        const close_tag_index = html_or_text.indexOf('>', type_index) + 1;
        const tag = html_or_text.slice(type_index, close_tag_index);
        mem_html += tag;
        type_index += tag.length;
        if (tag.match(/^<\/.*>$/)) {
          closing_tag_stack.pop();
        } else if (!void_tags.has(tag.toLowerCase())) {
          closing_tag_stack.push(tag.replace('<', '</'));
        }
      } else {
        mem_html += html_or_text[type_index++];
      }
      // Add temporary floating tag to avoid browser from adding closing tags which may break formatting on animation
      container[0].innerHTML = mem_html + (closing_tag_stack.length ? closing_tag_stack[closing_tag_stack.length - 1] : '');
      debouncer = setTimeout(type_fct, speed);
    } else {
      container[0].innerHTML = html_or_text; // Just to make sure everything is actually placed in the end
    }
  }
  type_fct();
}
