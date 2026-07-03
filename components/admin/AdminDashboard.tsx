"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { logoutAction, saveSectionAction } from "@/app/admin/actions";
import type { Content } from "@/lib/defaults";
import type { ContentKey } from "@/lib/content";

type Tab = "seo" | "site" | "sections" | "images" | "menu";

const TABS: { id: Tab; label: string }[] = [
  { id: "seo", label: "SEO" },
  { id: "site", label: "General" },
  { id: "sections", label: "Texts" },
  { id: "images", label: "Images" },
  { id: "menu", label: "Menu" },
];

/* ---------- small form primitives ---------- */

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[10px] uppercase tracking-[0.3em] text-ivory-dim">
        {label}
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border-b border-ivory/20 bg-transparent pb-2 text-sm font-light text-ivory outline-none transition-colors focus:border-gold"
      />
    </label>
  );
}

function Area({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[10px] uppercase tracking-[0.3em] text-ivory-dim">
        {label}
      </span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="resize-y border border-ivory/15 bg-transparent p-3 text-sm font-light leading-relaxed text-ivory outline-none transition-colors focus:border-gold"
      />
    </label>
  );
}

function GroupTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="border-b border-gold/30 pb-2 font-serif text-xl font-light text-gold-light">
      {children}
    </h3>
  );
}

function RowButton({
  onClick,
  children,
  tone = "default",
}: {
  onClick: () => void;
  children: React.ReactNode;
  tone?: "default" | "danger";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`border px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] transition-colors ${
        tone === "danger"
          ? "border-shu/60 text-shu hover:bg-shu hover:text-ivory"
          : "border-gold/50 text-gold hover:bg-gold hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

/* ---------- dashboard ---------- */

export default function AdminDashboard({
  initialContent,
  supabaseConfigured,
}: {
  initialContent: Content;
  supabaseConfigured: boolean;
}) {
  const [tab, setTab] = useState<Tab>("seo");
  const [content, setContent] = useState<Content>(initialContent);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function update<K extends ContentKey>(key: K, value: Content[K]) {
    setContent((c) => ({ ...c, [key]: value }));
  }

  function save(key: ContentKey) {
    setMessage(null);
    startTransition(async () => {
      const result = await saveSectionAction(key, content[key]);
      setMessage(
        result.error ? `Error: ${result.error}` : "Saved — site updated.",
      );
    });
  }

  const { seo, site, sections, images, menu } = content;

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory/10 pb-6">
        <div>
          <p className="font-jp text-sm tracking-[0.4em] text-gold">
            ベントウ・カフェ
          </p>
          <h1 className="mt-1 font-serif text-2xl font-light tracking-[0.2em] text-ivory">
            CONTENT MANAGEMENT
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/"
            target="_blank"
            className="border border-ivory/30 px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-ivory/80 transition-colors hover:border-gold hover:text-gold"
          >
            View Site
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              className="border border-shu/60 px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-shu transition-colors hover:bg-shu hover:text-ivory"
            >
              Log Out
            </button>
          </form>
        </div>
      </div>

      {!supabaseConfigured && (
        <p className="mt-6 border border-shu/50 bg-shu/10 p-4 text-sm font-light text-ivory/90">
          Supabase is not configured. Changes cannot be saved until{" "}
          <code>SUPABASE_SERVICE_ROLE_KEY</code> is added to{" "}
          <code>.env.local</code>; the site runs on default content.
        </p>
      )}

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTab(t.id);
              setMessage(null);
            }}
            className={`px-5 py-2.5 text-[11px] uppercase tracking-[0.3em] transition-colors ${
              tab === t.id
                ? "bg-gold text-ink"
                : "border border-ivory/15 text-ivory/70 hover:border-gold/50 hover:text-gold"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-10">
        {/* ---------------- SEO ---------------- */}
        {tab === "seo" && (
          <div className="flex flex-col gap-8">
            <GroupTitle>SEO / Meta</GroupTitle>
            <Field
              label="Title"
              value={seo.title}
              onChange={(v) => update("seo", { ...seo, title: v })}
            />
            <Area
              label="Description"
              value={seo.description}
              onChange={(v) => update("seo", { ...seo, description: v })}
            />
            <Area
              label="Keywords (comma-separated)"
              value={seo.keywords}
              onChange={(v) => update("seo", { ...seo, keywords: v })}
              rows={2}
            />
            <Field
              label="OG image URL"
              value={seo.ogImage}
              onChange={(v) => update("seo", { ...seo, ogImage: v })}
            />
          </div>
        )}

        {/* ---------------- Site general ---------------- */}
        {tab === "site" && (
          <div className="flex flex-col gap-8">
            <GroupTitle>Identity</GroupTitle>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Field
                label="Restaurant name"
                value={site.name}
                onChange={(v) => update("site", { ...site, name: v })}
              />
              <Field
                label="Japanese name"
                value={site.nameJP}
                onChange={(v) => update("site", { ...site, nameJP: v })}
              />
            </div>
            <Area
              label="Hero tagline"
              value={site.tagline}
              onChange={(v) => update("site", { ...site, tagline: v })}
              rows={2}
            />

            <GroupTitle>Contact & Address</GroupTitle>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Field
                label="Phone"
                value={site.phone}
                onChange={(v) => update("site", { ...site, phone: v })}
              />
              <Field
                label="Email"
                value={site.email}
                onChange={(v) => update("site", { ...site, email: v })}
              />
              <Field
                label="Street"
                value={site.address.street}
                onChange={(v) =>
                  update("site", {
                    ...site,
                    address: { ...site.address, street: v },
                  })
                }
              />
              <Field
                label="City"
                value={site.address.city}
                onChange={(v) =>
                  update("site", {
                    ...site,
                    address: { ...site.address, city: v },
                  })
                }
              />
              <Field
                label="Region / Province"
                value={site.address.region}
                onChange={(v) =>
                  update("site", {
                    ...site,
                    address: { ...site.address, region: v },
                  })
                }
              />
              <Field
                label="Postal code"
                value={site.address.postalCode}
                onChange={(v) =>
                  update("site", {
                    ...site,
                    address: { ...site.address, postalCode: v },
                  })
                }
              />
            </div>
            <Field
              label="Map query (Google Maps)"
              value={site.mapsQuery}
              onChange={(v) => update("site", { ...site, mapsQuery: v })}
            />

            <GroupTitle>Opening Hours</GroupTitle>
            {site.hours.map((row, i) => (
              <div key={i} className="flex items-end gap-4">
                <div className="grid flex-1 grid-cols-2 gap-4">
                  <Field
                    label="Days"
                    value={row.days}
                    onChange={(v) => {
                      const hours = [...site.hours];
                      hours[i] = { ...row, days: v };
                      update("site", { ...site, hours });
                    }}
                  />
                  <Field
                    label="Hours"
                    value={row.hours}
                    onChange={(v) => {
                      const hours = [...site.hours];
                      hours[i] = { ...row, hours: v };
                      update("site", { ...site, hours });
                    }}
                  />
                </div>
                <RowButton
                  tone="danger"
                  onClick={() =>
                    update("site", {
                      ...site,
                      hours: site.hours.filter((_, j) => j !== i),
                    })
                  }
                >
                  Remove
                </RowButton>
              </div>
            ))}
            <div>
              <RowButton
                onClick={() =>
                  update("site", {
                    ...site,
                    hours: [...site.hours, { days: "", hours: "" }],
                  })
                }
              >
                Add Row
              </RowButton>
            </div>

            <GroupTitle>Social Media</GroupTitle>
            {site.socials.map((social, i) => (
              <div key={i} className="flex items-end gap-4">
                <div className="grid flex-1 grid-cols-2 gap-4">
                  <Field
                    label="Label"
                    value={social.label}
                    onChange={(v) => {
                      const socials = [...site.socials];
                      socials[i] = { ...social, label: v };
                      update("site", { ...site, socials });
                    }}
                  />
                  <Field
                    label="Link (URL)"
                    value={social.href}
                    onChange={(v) => {
                      const socials = [...site.socials];
                      socials[i] = { ...social, href: v };
                      update("site", { ...site, socials });
                    }}
                  />
                </div>
                <RowButton
                  tone="danger"
                  onClick={() =>
                    update("site", {
                      ...site,
                      socials: site.socials.filter((_, j) => j !== i),
                    })
                  }
                >
                  Remove
                </RowButton>
              </div>
            ))}
            <div>
              <RowButton
                onClick={() =>
                  update("site", {
                    ...site,
                    socials: [...site.socials, { label: "", href: "" }],
                  })
                }
              >
                Add Row
              </RowButton>
            </div>

            <GroupTitle>Reservation Policy</GroupTitle>
            <Area
              label="Policy text"
              value={site.reservationPolicy}
              onChange={(v) =>
                update("site", { ...site, reservationPolicy: v })
              }
            />
          </div>
        )}

        {/* ---------------- Texts ---------------- */}
        {tab === "sections" && (
          <div className="flex flex-col gap-8">
            <GroupTitle>Philosophy</GroupTitle>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Field
                label="Kanji"
                value={sections.philosophy.kanji}
                onChange={(v) =>
                  update("sections", {
                    ...sections,
                    philosophy: { ...sections.philosophy, kanji: v },
                  })
                }
              />
              <Field
                label="Kanji meaning"
                value={sections.philosophy.kanjiMeaning}
                onChange={(v) =>
                  update("sections", {
                    ...sections,
                    philosophy: { ...sections.philosophy, kanjiMeaning: v },
                  })
                }
              />
            </div>
            {sections.philosophy.lines.map((line, i) => (
              <Area
                key={i}
                label={`Line ${i + 1}`}
                value={line}
                rows={2}
                onChange={(v) => {
                  const lines = [...sections.philosophy.lines];
                  lines[i] = v;
                  update("sections", {
                    ...sections,
                    philosophy: { ...sections.philosophy, lines },
                  });
                }}
              />
            ))}

            <GroupTitle>Craftsmanship</GroupTitle>
            <Field
              label="Section title"
              value={sections.craftsmanship.title}
              onChange={(v) =>
                update("sections", {
                  ...sections,
                  craftsmanship: { ...sections.craftsmanship, title: v },
                })
              }
            />
            {sections.craftsmanship.items.map((item, i) => (
              <div
                key={i}
                className="flex flex-col gap-4 border border-ivory/10 p-5"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field
                    label="Title"
                    value={item.title}
                    onChange={(v) => {
                      const items = [...sections.craftsmanship.items];
                      items[i] = { ...item, title: v };
                      update("sections", {
                        ...sections,
                        craftsmanship: { ...sections.craftsmanship, items },
                      });
                    }}
                  />
                  <Field
                    label="Japanese"
                    value={item.jp}
                    onChange={(v) => {
                      const items = [...sections.craftsmanship.items];
                      items[i] = { ...item, jp: v };
                      update("sections", {
                        ...sections,
                        craftsmanship: { ...sections.craftsmanship, items },
                      });
                    }}
                  />
                </div>
                <Area
                  label="Text"
                  value={item.text}
                  rows={2}
                  onChange={(v) => {
                    const items = [...sections.craftsmanship.items];
                    items[i] = { ...item, text: v };
                    update("sections", {
                      ...sections,
                      craftsmanship: { ...sections.craftsmanship, items },
                    });
                  }}
                />
              </div>
            ))}

            <GroupTitle>Chef Story</GroupTitle>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <Field
                label="Name"
                value={sections.chef.name}
                onChange={(v) =>
                  update("sections", {
                    ...sections,
                    chef: { ...sections.chef, name: v },
                  })
                }
              />
              <Field
                label="Japanese name"
                value={sections.chef.jp}
                onChange={(v) =>
                  update("sections", {
                    ...sections,
                    chef: { ...sections.chef, jp: v },
                  })
                }
              />
              <Field
                label="Role"
                value={sections.chef.role}
                onChange={(v) =>
                  update("sections", {
                    ...sections,
                    chef: { ...sections.chef, role: v },
                  })
                }
              />
            </div>
            {sections.chef.story.map((paragraph, i) => (
              <Area
                key={i}
                label={`Story paragraph ${i + 1}`}
                value={paragraph}
                rows={2}
                onChange={(v) => {
                  const story = [...sections.chef.story];
                  story[i] = v;
                  update("sections", {
                    ...sections,
                    chef: { ...sections.chef, story },
                  });
                }}
              />
            ))}
            <Area
              label="Quote"
              value={sections.chef.quote}
              rows={2}
              onChange={(v) =>
                update("sections", {
                  ...sections,
                  chef: { ...sections.chef, quote: v },
                })
              }
            />

            <GroupTitle>Omakase</GroupTitle>
            <Area
              label="Intro text"
              value={sections.omakase.intro}
              onChange={(v) =>
                update("sections", {
                  ...sections,
                  omakase: { ...sections.omakase, intro: v },
                })
              }
            />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Field
                label="Price"
                value={sections.omakase.price}
                onChange={(v) =>
                  update("sections", {
                    ...sections,
                    omakase: { ...sections.omakase, price: v },
                  })
                }
              />
              <Field
                label="Note"
                value={sections.omakase.note}
                onChange={(v) =>
                  update("sections", {
                    ...sections,
                    omakase: { ...sections.omakase, note: v },
                  })
                }
              />
            </div>
            {sections.omakase.courses.map((course, i) => (
              <div
                key={i}
                className="flex flex-col gap-4 border border-ivory/10 p-5"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <Field
                    label="Number"
                    value={course.number}
                    onChange={(v) => {
                      const courses = [...sections.omakase.courses];
                      courses[i] = { ...course, number: v };
                      update("sections", {
                        ...sections,
                        omakase: { ...sections.omakase, courses },
                      });
                    }}
                  />
                  <Field
                    label="Name"
                    value={course.name}
                    onChange={(v) => {
                      const courses = [...sections.omakase.courses];
                      courses[i] = { ...course, name: v };
                      update("sections", {
                        ...sections,
                        omakase: { ...sections.omakase, courses },
                      });
                    }}
                  />
                  <Field
                    label="Japanese"
                    value={course.jp}
                    onChange={(v) => {
                      const courses = [...sections.omakase.courses];
                      courses[i] = { ...course, jp: v };
                      update("sections", {
                        ...sections,
                        omakase: { ...sections.omakase, courses },
                      });
                    }}
                  />
                </div>
                <Area
                  label="Description"
                  value={course.description}
                  rows={2}
                  onChange={(v) => {
                    const courses = [...sections.omakase.courses];
                    courses[i] = { ...course, description: v };
                    update("sections", {
                      ...sections,
                      omakase: { ...sections.omakase, courses },
                    });
                  }}
                />
              </div>
            ))}

            <GroupTitle>Seasonal Ingredients</GroupTitle>
            <Area
              label="Intro text"
              value={sections.ingredients.intro}
              onChange={(v) =>
                update("sections", {
                  ...sections,
                  ingredients: { ...sections.ingredients, intro: v },
                })
              }
            />
            {sections.ingredients.items.map((item, i) => (
              <div key={i} className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <Field
                  label="Name"
                  value={item.name}
                  onChange={(v) => {
                    const items = [...sections.ingredients.items];
                    items[i] = { ...item, name: v };
                    update("sections", {
                      ...sections,
                      ingredients: { ...sections.ingredients, items },
                    });
                  }}
                />
                <Field
                  label="Japanese"
                  value={item.jp}
                  onChange={(v) => {
                    const items = [...sections.ingredients.items];
                    items[i] = { ...item, jp: v };
                    update("sections", {
                      ...sections,
                      ingredients: { ...sections.ingredients, items },
                    });
                  }}
                />
                <Field
                  label="Origin"
                  value={item.origin}
                  onChange={(v) => {
                    const items = [...sections.ingredients.items];
                    items[i] = { ...item, origin: v };
                    update("sections", {
                      ...sections,
                      ingredients: { ...sections.ingredients, items },
                    });
                  }}
                />
                <Field
                  label="Season"
                  value={item.season}
                  onChange={(v) => {
                    const items = [...sections.ingredients.items];
                    items[i] = { ...item, season: v };
                    update("sections", {
                      ...sections,
                      ingredients: { ...sections.ingredients, items },
                    });
                  }}
                />
              </div>
            ))}

            <GroupTitle>Interior</GroupTitle>
            <Field
              label="Title"
              value={sections.interior.title}
              onChange={(v) =>
                update("sections", {
                  ...sections,
                  interior: { ...sections.interior, title: v },
                })
              }
            />
            {sections.interior.text.map((paragraph, i) => (
              <Area
                key={i}
                label={`Paragraph ${i + 1}`}
                value={paragraph}
                rows={2}
                onChange={(v) => {
                  const text = [...sections.interior.text];
                  text[i] = v;
                  update("sections", {
                    ...sections,
                    interior: { ...sections.interior, text },
                  });
                }}
              />
            ))}
          </div>
        )}

        {/* ---------------- Images ---------------- */}
        {tab === "images" && (
          <div className="flex flex-col gap-8">
            <GroupTitle>Section Images</GroupTitle>
            {(
              [
                ["hero", "Hero"],
                ["philosophy", "Philosophy"],
                ["craftsmanship", "Craftsmanship"],
                ["chef", "Chef"],
                ["omakase", "Omakase banner"],
                ["ingredients", "Ingredients"],
                ["interior", "Interior"],
              ] as const
            ).map(([key, label]) => (
              <div key={key} className="flex items-end gap-5">
                <div className="relative h-20 w-28 shrink-0 overflow-hidden border border-ivory/15 bg-coal">
                  {images[key] && (
                    <Image
                      src={images[key]}
                      alt={label}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="flex-1">
                  <Field
                    label={`${label} — URL`}
                    value={images[key]}
                    onChange={(v) => update("images", { ...images, [key]: v })}
                  />
                </div>
              </div>
            ))}

            <GroupTitle>Gallery</GroupTitle>
            {images.gallery.map((item, i) => (
              <div key={i} className="flex items-end gap-5">
                <div className="relative h-20 w-28 shrink-0 overflow-hidden border border-ivory/15 bg-coal">
                  {item.src && (
                    <Image
                      src={item.src}
                      alt={item.alt || `Gallery ${i + 1}`}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field
                    label="Image URL"
                    value={item.src}
                    onChange={(v) => {
                      const gallery = [...images.gallery];
                      gallery[i] = { ...item, src: v };
                      update("images", { ...images, gallery });
                    }}
                  />
                  <Field
                    label="Alt text"
                    value={item.alt}
                    onChange={(v) => {
                      const gallery = [...images.gallery];
                      gallery[i] = { ...item, alt: v };
                      update("images", { ...images, gallery });
                    }}
                  />
                </div>
                <RowButton
                  tone="danger"
                  onClick={() =>
                    update("images", {
                      ...images,
                      gallery: images.gallery.filter((_, j) => j !== i),
                    })
                  }
                >
                  Remove
                </RowButton>
              </div>
            ))}
            <div>
              <RowButton
                onClick={() =>
                  update("images", {
                    ...images,
                    gallery: [...images.gallery, { src: "", alt: "" }],
                  })
                }
              >
                Add Image
              </RowButton>
            </div>
          </div>
        )}

        {/* ---------------- Menu ---------------- */}
        {tab === "menu" && (
          <div className="flex flex-col gap-8">
            <GroupTitle>Teishoku Set Menu</GroupTitle>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Field
                label="Title"
                value={menu.teishoku.title}
                onChange={(v) =>
                  update("menu", {
                    ...menu,
                    teishoku: { ...menu.teishoku, title: v },
                  })
                }
              />
              <Field
                label="Japanese title"
                value={menu.teishoku.jp}
                onChange={(v) =>
                  update("menu", {
                    ...menu,
                    teishoku: { ...menu.teishoku, jp: v },
                  })
                }
              />
            </div>
            {menu.teishoku.intro.map((paragraph, i) => (
              <Area
                key={i}
                label={`Intro paragraph ${i + 1}`}
                value={paragraph}
                onChange={(v) => {
                  const intro = [...menu.teishoku.intro];
                  intro[i] = v;
                  update("menu", {
                    ...menu,
                    teishoku: { ...menu.teishoku, intro },
                  });
                }}
              />
            ))}

            <Field
              label="Step 1 label"
              value={menu.teishoku.stepOneLabel}
              onChange={(v) =>
                update("menu", {
                  ...menu,
                  teishoku: { ...menu.teishoku, stepOneLabel: v },
                })
              }
            />
            {menu.teishoku.mains.map((item, i) => (
              <div key={i} className="flex items-end gap-4">
                <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-[2fr_1fr_5rem]">
                  <Field
                    label="Main dish"
                    value={item.name}
                    onChange={(v) => {
                      const mains = [...menu.teishoku.mains];
                      mains[i] = { ...item, name: v };
                      update("menu", {
                        ...menu,
                        teishoku: { ...menu.teishoku, mains },
                      });
                    }}
                  />
                  <Field
                    label="Description"
                    value={item.description}
                    onChange={(v) => {
                      const mains = [...menu.teishoku.mains];
                      mains[i] = { ...item, description: v };
                      update("menu", {
                        ...menu,
                        teishoku: { ...menu.teishoku, mains },
                      });
                    }}
                  />
                  <Field
                    label="Price"
                    value={item.price}
                    onChange={(v) => {
                      const mains = [...menu.teishoku.mains];
                      mains[i] = { ...item, price: v };
                      update("menu", {
                        ...menu,
                        teishoku: { ...menu.teishoku, mains },
                      });
                    }}
                  />
                </div>
                <RowButton
                  tone="danger"
                  onClick={() =>
                    update("menu", {
                      ...menu,
                      teishoku: {
                        ...menu.teishoku,
                        mains: menu.teishoku.mains.filter((_, j) => j !== i),
                      },
                    })
                  }
                >
                  Remove
                </RowButton>
              </div>
            ))}
            <div>
              <RowButton
                onClick={() =>
                  update("menu", {
                    ...menu,
                    teishoku: {
                      ...menu.teishoku,
                      mains: [
                        ...menu.teishoku.mains,
                        { name: "", description: "+ choice of base", price: "$" },
                      ],
                    },
                  })
                }
              >
                Add Main Dish
              </RowButton>
            </div>

            <Field
              label="Step 2 label"
              value={menu.teishoku.stepTwoLabel}
              onChange={(v) =>
                update("menu", {
                  ...menu,
                  teishoku: { ...menu.teishoku, stepTwoLabel: v },
                })
              }
            />
            {menu.teishoku.bases.map((base, i) => (
              <div key={i} className="flex items-end gap-4">
                <div className="grid flex-1 grid-cols-2 gap-4">
                  <Field
                    label="Base option"
                    value={base.name}
                    onChange={(v) => {
                      const bases = [...menu.teishoku.bases];
                      bases[i] = { ...base, name: v };
                      update("menu", {
                        ...menu,
                        teishoku: { ...menu.teishoku, bases },
                      });
                    }}
                  />
                  <Field
                    label="Extra charge (e.g. +$2)"
                    value={base.extra}
                    onChange={(v) => {
                      const bases = [...menu.teishoku.bases];
                      bases[i] = { ...base, extra: v };
                      update("menu", {
                        ...menu,
                        teishoku: { ...menu.teishoku, bases },
                      });
                    }}
                  />
                </div>
                <RowButton
                  tone="danger"
                  onClick={() =>
                    update("menu", {
                      ...menu,
                      teishoku: {
                        ...menu.teishoku,
                        bases: menu.teishoku.bases.filter((_, j) => j !== i),
                      },
                    })
                  }
                >
                  Remove
                </RowButton>
              </div>
            ))}
            <div>
              <RowButton
                onClick={() =>
                  update("menu", {
                    ...menu,
                    teishoku: {
                      ...menu.teishoku,
                      bases: [...menu.teishoku.bases, { name: "", extra: "" }],
                    },
                  })
                }
              >
                Add Base
              </RowButton>
            </div>
            <Area
              label="Teishoku note"
              value={menu.teishoku.note}
              rows={2}
              onChange={(v) =>
                update("menu", {
                  ...menu,
                  teishoku: { ...menu.teishoku, note: v },
                })
              }
            />

            <GroupTitle>Sushi Bar Menu</GroupTitle>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Field
                label="Title"
                value={menu.sushi.title}
                onChange={(v) =>
                  update("menu", { ...menu, sushi: { ...menu.sushi, title: v } })
                }
              />
              <Field
                label="Japanese title"
                value={menu.sushi.jp}
                onChange={(v) =>
                  update("menu", { ...menu, sushi: { ...menu.sushi, jp: v } })
                }
              />
            </div>
            <Area
              label="Note"
              value={menu.sushi.note}
              rows={2}
              onChange={(v) =>
                update("menu", { ...menu, sushi: { ...menu.sushi, note: v } })
              }
            />
            {menu.sushi.items.map((item, i) => (
              <div key={i} className="flex items-end gap-4">
                <div className="grid flex-1 grid-cols-[2fr_6rem] gap-4">
                  <Field
                    label="Set"
                    value={item.name}
                    onChange={(v) => {
                      const items = [...menu.sushi.items];
                      items[i] = { ...item, name: v };
                      update("menu", {
                        ...menu,
                        sushi: { ...menu.sushi, items },
                      });
                    }}
                  />
                  <Field
                    label="Price"
                    value={item.price}
                    onChange={(v) => {
                      const items = [...menu.sushi.items];
                      items[i] = { ...item, price: v };
                      update("menu", {
                        ...menu,
                        sushi: { ...menu.sushi, items },
                      });
                    }}
                  />
                </div>
                <RowButton
                  tone="danger"
                  onClick={() =>
                    update("menu", {
                      ...menu,
                      sushi: {
                        ...menu.sushi,
                        items: menu.sushi.items.filter((_, j) => j !== i),
                      },
                    })
                  }
                >
                  Remove
                </RowButton>
              </div>
            ))}
            <div>
              <RowButton
                onClick={() =>
                  update("menu", {
                    ...menu,
                    sushi: {
                      ...menu.sushi,
                      items: [...menu.sushi.items, { name: "", price: "$" }],
                    },
                  })
                }
              >
                Add Set
              </RowButton>
            </div>
          </div>
        )}

        {/* Save bar */}
        <div className="sticky bottom-0 -mx-6 flex items-center justify-between gap-4 border-t border-ivory/10 bg-ink/95 px-6 py-5 backdrop-blur">
          <p
            className={`text-sm font-light ${
              message?.startsWith("Error") ? "text-shu" : "text-gold-light"
            }`}
            aria-live="polite"
          >
            {message}
          </p>
          <button
            type="button"
            disabled={pending}
            onClick={() => save(tab)}
            className="bg-gold px-10 py-3.5 text-[11px] uppercase tracking-[0.35em] text-ink transition-opacity hover:opacity-85 disabled:opacity-50"
          >
            {pending ? "Saving…" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
