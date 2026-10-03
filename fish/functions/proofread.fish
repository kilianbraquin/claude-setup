function proofread --description 'Proofread the clipboard text with the proofread agent'
    set -l original (pbpaste)
    if test -z "$original"
        echo 'proofread: clipboard is empty' >&2
        return 1
    end

    set -l corrected (string join \n -- $original | command claude --agent proofread -p --effort medium --strict-mcp-config --disable-slash-commands --no-session-persistence)
    set -l claude_status $status
    if test $claude_status -ne 0
        echo "proofread: claude exited with status $claude_status, clipboard left unchanged" >&2
        return $claude_status
    end
    if test -z "$corrected"
        echo 'proofread: empty output, clipboard left unchanged' >&2
        return 1
    end

    string join \n -- $corrected | pbcopy
end
