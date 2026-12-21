// The long parts of a page (guides, price tables, questions, reviews, galleries), written as data in each cover's file.
export type Block =
  | { type: 'text'; title: string; text: string[] }
  | { type: 'facts'; title: string; rows: [string, string][] }
  | { type: 'climate'; title: string; rain: number[]; high?: number[]; low?: number[]; mean?: number[] } // one number per month
  | { type: 'table'; title: string; head: string[]; rows: string[][]; note?: string }
  | { type: 'faq'; title: string; items: [string, string][] }                        // question, answer
  | { type: 'steps'; title: string; items: [string, string][] }                      // step name, what happens
  | { type: 'cards'; title: string; intro?: string; items: { title: string; text: string; img?: string; meta?: string; href?: string }[] }
  | { type: 'gallery'; title: string; items: [string, string][] }                    // image name in public/img, caption
  | { type: 'quotes'; title: string; items: [string, string, string?][] }            // who, what they wrote, date or place

