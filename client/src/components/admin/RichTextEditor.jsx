import React, { useEffect, useState, useRef } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";

/**
 * Word-style Tiptap Rich Text Editor for Admin Blog Content.
 */
export const RichTextEditor = ({ value = "", onChange }) => {
  const [, setSelectionTick] = useState(0);
  const [linkPopover, setLinkPopover] = useState(null); // { top, left } | null
  const [linkUrl, setLinkUrl] = useState("");
  const wrapRef = useRef(null);
  const linkInputRef = useRef(null);
  const openLinkPopoverRef = useRef(null);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3, 4, 5, 6] },
        link: false,
      }),
      Link.configure({
        openOnClick: false,
        autolink: true,
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Highlight.configure({
        multicolor: false,
      }),
    ],
    content: value || "",
    editorProps: {
      handleKeyDown: (_view, event) => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
          event.preventDefault();
          if (openLinkPopoverRef.current) {
            openLinkPopoverRef.current();
          }
          return true;
        }
        return false;
      },
    },
    onUpdate: ({ editor: ed }) => {
      if (onChange) {
        onChange(ed.getHTML());
      }
    },
    onSelectionUpdate: () => {
      setSelectionTick((t) => t + 1);
    },
    onTransaction: () => {
      setSelectionTick((t) => t + 1);
    },
  });

  // Sync external value changes (e.g. clicking Edit on a post or resetting form)
  useEffect(() => {
    if (!editor) return;
    const current = editor.getHTML();
    if ((value || "") !== current) {
      editor.commands.setContent(value || "", false);
    }
  }, [value, editor]);

  if (!editor) return null;

  const currentHeading = editor.isActive("heading", { level: 1 })
    ? "1"
    : editor.isActive("heading", { level: 2 })
      ? "2"
      : editor.isActive("heading", { level: 3 })
        ? "3"
        : editor.isActive("heading", { level: 4 })
          ? "4"
          : editor.isActive("heading", { level: 5 })
            ? "5"
            : editor.isActive("heading", { level: 6 })
              ? "6"
              : "0";

  const handleHeadingChange = (e) => {
    const level = Number(e.target.value);
    if (level === 0) {
      editor.chain().focus().setParagraph().run();
    } else {
      editor.chain().focus().setHeading({ level }).run();
    }
  };

  const openLinkPopover = () => {
    if (!editor || !wrapRef.current) return;
    const prevUrl = editor.getAttributes("link").href || "";
    setLinkUrl(prevUrl);

    const { from } = editor.state.selection;
    const coords = editor.view.coordsAtPos(from);
    const wrapRect = wrapRef.current.getBoundingClientRect();
    const popoverWidth = 320;
    const rawLeft = coords.left - wrapRect.left;
    const clampedLeft = Math.max(
      10,
      Math.min(rawLeft, wrapRect.width - popoverWidth - 10)
    );
    const top = Math.max(48, coords.bottom - wrapRect.top + 8);

    setLinkPopover({ top, left: clampedLeft });
    setTimeout(() => {
      if (linkInputRef.current) {
        linkInputRef.current.focus();
        linkInputRef.current.select();
      }
    }, 10);
  };

  openLinkPopoverRef.current = openLinkPopover;

  const applyLink = () => {
    if (!editor) return;
    const trimmed = linkUrl.trim();
    if (!trimmed) {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      setLinkPopover(null);
      return;
    }
    const normalized =
      /^(https?:\/\/|mailto:|tel:|\/|#)/i.test(trimmed)
        ? trimmed
        : `https://${trimmed}`;

    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: normalized })
      .run();
    setLinkPopover(null);
  };

  const removeLink = () => {
    if (!editor) return;
    editor.chain().focus().extendMarkRange("link").unsetLink().run();
    setLinkPopover(null);
  };

  const handleSetLink = () => {
    if (linkPopover) {
      setLinkPopover(null);
      editor.commands.focus();
    } else {
      openLinkPopover();
    }
  };

  const plainText = editor.getText().trim();
  const wordCount = plainText ? plainText.split(/\s+/).length : 0;
  const charCount = plainText.length;

  const headingLevel = [1, 2, 3, 4, 5, 6].find((lvl) =>
    editor.isActive("heading", { level: lvl })
  );

  const blockTypeLabel = headingLevel
    ? `Heading ${headingLevel}`
    : editor.isActive("blockquote")
    ? "Blockquote"
    : editor.isActive("codeBlock")
    ? "Code Block"
    : editor.isActive("bulletList")
    ? "Bullet List"
    : editor.isActive("orderedList")
    ? "Numbered List"
    : "Normal Text";

  const activeMarks = [
    editor.isActive("bold") && "Bold",
    editor.isActive("italic") && "Italic",
    editor.isActive("underline") && "Underline",
    editor.isActive("strike") && "Strike",
    editor.isActive("highlight") && "Highlight",
    editor.isActive("link") && "Link",
  ].filter(Boolean);

  return (
    <div ref={wrapRef} className="siara-tiptap-wrap" style={{ position: "relative" }}>
      {/* Word-like Ribbon Toolbar */}
      <div
        className="siara-tiptap-toolbar"
        role="toolbar"
        aria-label="Word-style formatting toolbar"
      >
        {/* Heading / Paragraph Style Selector */}
        <div className="siara-tiptap-group">
          <select
            className="siara-tiptap-select"
            value={currentHeading}
            onChange={handleHeadingChange}
            aria-label="Text style"
            title="Heading & Paragraph Styles"
          >
            <option value="0">Normal Text</option>
            <option value="1">Heading 1</option>
            <option value="2">Heading 2</option>
            <option value="3">Heading 3</option>
            <option value="4">Heading 4</option>
            <option value="5">Heading 5</option>
            <option value="6">Heading 6</option>
          </select>
        </div>

        <span className="siara-tiptap-sep" aria-hidden="true" />

        {/* Text Formatting */}
        <div className="siara-tiptap-group">
          <button
            type="button"
            title="Bold (Ctrl+B)"
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={`siara-tiptap-btn ${editor.isActive("bold") ? "is-active" : ""}`}
            style={{ fontWeight: 700 }}
          >
            B
          </button>
          <button
            type="button"
            title="Italic (Ctrl+I)"
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={`siara-tiptap-btn ${editor.isActive("italic") ? "is-active" : ""}`}
            style={{ fontStyle: "italic" }}
          >
            I
          </button>
          <button
            type="button"
            title="Underline (Ctrl+U)"
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            className={`siara-tiptap-btn ${editor.isActive("underline") ? "is-active" : ""}`}
            style={{ textDecoration: "underline" }}
          >
            U
          </button>
          <button
            type="button"
            title="Strikethrough"
            onClick={() => editor.chain().focus().toggleStrike().run()}
            className={`siara-tiptap-btn ${editor.isActive("strike") ? "is-active" : ""}`}
            style={{ textDecoration: "line-through" }}
          >
            S
          </button>
          <button
            type="button"
            title="Highlight"
            onClick={() => editor.chain().focus().toggleHighlight().run()}
            className={`siara-tiptap-btn ${editor.isActive("highlight") ? "is-active" : ""}`}
          >
            Highlight
          </button>
          <button
            type="button"
            title="Clear Formatting"
            onClick={() =>
              editor.chain().focus().unsetAllMarks().clearNodes().run()
            }
            className="siara-tiptap-btn"
          >
            Clear
          </button>
        </div>

        <span className="siara-tiptap-sep" aria-hidden="true" />

        {/* Alignment */}
        <div className="siara-tiptap-group">
          {[
            { align: "left", label: "Left" },
            { align: "center", label: "Center" },
            { align: "right", label: "Right" },
            { align: "justify", label: "Justify" },
          ].map((item) => (
            <button
              key={item.align}
              type="button"
              title={`Align ${item.label}`}
              onClick={() =>
                editor.chain().focus().setTextAlign(item.align).run()
              }
              className={`siara-tiptap-btn ${editor.isActive({ textAlign: item.align }) ? "is-active" : ""
                }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="siara-tiptap-sep" aria-hidden="true" />

        {/* Lists & Blocks */}
        <div className="siara-tiptap-group">
          <button
            type="button"
            title="Bullet List"
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={`siara-tiptap-btn ${editor.isActive("bulletList") ? "is-active" : ""
              }`}
          >
            • List
          </button>
          <button
            type="button"
            title="Numbered List"
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={`siara-tiptap-btn ${editor.isActive("orderedList") ? "is-active" : ""
              }`}
          >
            1. List
          </button>
          <button
            type="button"
            title="Blockquote"
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            className={`siara-tiptap-btn ${editor.isActive("blockquote") ? "is-active" : ""
              }`}
          >
            Quote
          </button>
          <button
            type="button"
            title="Insert Divider Line"
            onClick={() => editor.chain().focus().setHorizontalRule().run()}
            className="siara-tiptap-btn"
          >
            Divider
          </button>
          <button
            type="button"
            title="Code Block"
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
            className={`siara-tiptap-btn ${editor.isActive("codeBlock") ? "is-active" : ""
              }`}
          >
            {"</>"}
          </button>
          <button
            type="button"
            title="Insert / Edit Link"
            onClick={handleSetLink}
            className={`siara-tiptap-btn ${editor.isActive("link") ? "is-active" : ""
              }`}
          >
            Link
          </button>
        </div>

        <span className="siara-tiptap-sep" aria-hidden="true" />

        {/* Undo / Redo */}
        <div className="siara-tiptap-group">
          <button
            type="button"
            title="Undo (Ctrl+Z)"
            disabled={!editor.can().undo()}
            onClick={() => editor.chain().focus().undo().run()}
            className="siara-tiptap-btn"
          >
            Undo
          </button>
          <button
            type="button"
            title="Redo (Ctrl+Y)"
            disabled={!editor.can().redo()}
            onClick={() => editor.chain().focus().redo().run()}
            className="siara-tiptap-btn"
          >
            Redo
          </button>
        </div>
      </div>

      {/* Document Canvas */}
      <EditorContent editor={editor} className="siara-tiptap-editor" />

      {/* Inline Floating Link Popover (at selected text position) */}
      {linkPopover && (
        <div
          className="siara-tiptap-link-popover"
          style={{ top: `${linkPopover.top}px`, left: `${linkPopover.left}px` }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              e.stopPropagation();
              applyLink();
            } else if (e.key === "Escape") {
              e.preventDefault();
              e.stopPropagation();
              setLinkPopover(null);
              editor.commands.focus();
            }
          }}
        >
          <input
            ref={linkInputRef}
            type="text"
            className="siara-tiptap-link-input"
            placeholder="Paste or type URL (https://...)"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            aria-label="Link URL"
          />
          <button
            type="button"
            onClick={applyLink}
            className="siara-tiptap-link-apply"
          >
            Apply
          </button>
          {editor.isActive("link") && (
            <button
              type="button"
              onClick={removeLink}
              className="siara-tiptap-link-remove"
              title="Remove link"
            >
              Unlink
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setLinkPopover(null);
              editor.commands.focus();
            }}
            className="siara-tiptap-link-cancel"
            aria-label="Close link input"
          >
            ×
          </button>
        </div>
      )}

      {/* Word-like Status Bar */}
      <div className="siara-tiptap-statusbar">
        <span>
          {wordCount} {wordCount === 1 ? "word" : "words"} · {charCount}{" "}
          characters
        </span>
        <span className="siara-tiptap-selection-pill">
          Selected: <strong>{blockTypeLabel}</strong>
          {activeMarks.length > 0 ? ` · ${activeMarks.join(", ")}` : ""}
        </span>
      </div>
    </div>
  );
};

export default RichTextEditor;
