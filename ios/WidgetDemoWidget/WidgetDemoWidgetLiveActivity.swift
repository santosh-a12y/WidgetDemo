//
//  WidgetDemoWidgetLiveActivity.swift
//  WidgetDemoWidget
//
//  Created by Santosh Yadav on 03/05/26.
//

import ActivityKit
import WidgetKit
import SwiftUI

struct WidgetDemoWidgetAttributes: ActivityAttributes {
    public struct ContentState: Codable, Hashable {
        // Dynamic stateful properties about your activity go here!
        var emoji: String
    }

    // Fixed non-changing properties about your activity go here!
    var name: String
}

struct WidgetDemoWidgetLiveActivity: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: WidgetDemoWidgetAttributes.self) { context in
            // Lock screen/banner UI goes here
            VStack {
                Text("Hello \(context.state.emoji)")
            }
            .activityBackgroundTint(Color.cyan)
            .activitySystemActionForegroundColor(Color.black)

        } dynamicIsland: { context in
            DynamicIsland {
                // Expanded UI goes here.  Compose the expanded UI through
                // various regions, like leading/trailing/center/bottom
                DynamicIslandExpandedRegion(.leading) {
                    Text("Leading")
                }
                DynamicIslandExpandedRegion(.trailing) {
                    Text("Trailing")
                }
                DynamicIslandExpandedRegion(.bottom) {
                    Text("Bottom \(context.state.emoji)")
                    // more content
                }
            } compactLeading: {
                Text("L")
            } compactTrailing: {
                Text("T \(context.state.emoji)")
            } minimal: {
                Text(context.state.emoji)
            }
            .widgetURL(URL(string: "http://www.apple.com"))
            .keylineTint(Color.red)
        }
    }
}

extension WidgetDemoWidgetAttributes {
    fileprivate static var preview: WidgetDemoWidgetAttributes {
        WidgetDemoWidgetAttributes(name: "World")
    }
}

extension WidgetDemoWidgetAttributes.ContentState {
    fileprivate static var smiley: WidgetDemoWidgetAttributes.ContentState {
        WidgetDemoWidgetAttributes.ContentState(emoji: "😀")
     }
     
     fileprivate static var starEyes: WidgetDemoWidgetAttributes.ContentState {
         WidgetDemoWidgetAttributes.ContentState(emoji: "🤩")
     }
}

#Preview("Notification", as: .content, using: WidgetDemoWidgetAttributes.preview) {
   WidgetDemoWidgetLiveActivity()
} contentStates: {
    WidgetDemoWidgetAttributes.ContentState.smiley
    WidgetDemoWidgetAttributes.ContentState.starEyes
}
