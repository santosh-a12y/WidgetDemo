//
//  WidgetDemoWidget.swift
//  WidgetDemoWidget
//
//  Created by Santosh Yadav on 03/05/26.
//

import WidgetKit
import SwiftUI

struct Provider: TimelineProvider {
    func placeholder(in context: Context) -> SimpleEntry {
        SimpleEntry(date: Date(), text: "Placeholder")
    }

    func getSnapshot(in context: Context, completion: @escaping (SimpleEntry) -> ()) {
        let entry = SimpleEntry(date: Date(), text: getData())
        completion(entry)
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<Entry>) -> ()) {
        let entry = SimpleEntry(date: Date(), text: getData())
        let timeline = Timeline(entries: [entry], policy: .atEnd)
        completion(timeline)
    }

    private func getData() -> String {
        let userDefaults = UserDefaults(suiteName: "group.com.widgetdemo")
        return userDefaults?.string(forKey: "appData") ?? "No input yet"
    }
}

struct SimpleEntry: TimelineEntry {
    let date: Date
    let text: String
}

struct WidgetDemoWidgetEntryView : View {
    var entry: Provider.Entry

    var body: some View {
        VStack {
            Text("Widget Demo")
                .font(.headline)
            Text(entry.text)
                .font(.body)
        }
        .padding()
    }
}

struct WidgetDemoWidget: Widget {
    let kind: String = "WidgetDemoWidget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: Provider()) { entry in
            WidgetDemoWidgetEntryView(entry: entry)
        }
        .configurationDisplayName("Widget Demo")
        .description("This is an example widget.")
    }
}
